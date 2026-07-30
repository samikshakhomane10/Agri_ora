import uuid
from fastapi.testclient import TestClient
from main import app
from app.database.database import SessionLocal
from app.models.user import User
from app.models.product import Product
from app.models.order import Order

client = TestClient(app)


def test_customer_apis_suite():
    # 1. Setup user & product in DB
    db = SessionLocal()
    c_user = User(
        full_name="Customer User",
        email=f"customer_{uuid.uuid4().hex[:6]}@example.com",
        password="Password@123",
        phone="9988776655",
        role="customer"
    )
    db.add(c_user)
    db.commit()

    prod = Product(
        name="Fresh Strawberries",
        category="Fruits",
        price=180.0,
        quantity=30,
        unit="box",
        is_organic=True,
        is_seasonal=True
    )
    db.add(prod)
    db.commit()

    c_id = c_user.id
    p_id = prod.id
    db.close()

    # 2. Test Browse Products with Filters & Sorting
    browse_res = client.get("/api/customer/products?q=Strawberries&category=Fruits&min_price=100&max_price=300&is_organic=true&sort_by=price_asc")
    assert browse_res.status_code == 200
    b_data = browse_res.json()
    assert b_data["success"] is True
    assert b_data["total_count"] >= 1

    # 3. Test Profile View & Update
    prof_res = client.get(f"/api/customer/profile/{c_id}")
    assert prof_res.status_code == 200
    assert prof_res.json()["email"] == c_user.email

    update_prof = client.put(f"/api/customer/profile/{c_id}", json={"full_name": "Customer User Updated", "phone": "9988770000"})
    assert update_prof.status_code == 200

    # 4. Test Recently Viewed & Recommendations
    rv_res = client.post("/api/customer/recently-viewed", json={"user_id": c_id, "product_id": p_id})
    assert rv_res.status_code == 200

    get_rv = client.get(f"/api/customer/recently-viewed/{c_id}")
    assert get_rv.status_code == 200
    assert len(get_rv.json()["products"]) >= 1

    rec_res = client.get(f"/api/customer/recommendations/{c_id}")
    assert rec_res.status_code == 200

    # 5. Test Support Tickets
    tkt_res = client.post("/api/customer/tickets", json={"user_id": c_id, "subject": "Delivery Inquiry", "message": "When will my order arrive?"})
    assert tkt_res.status_code == 200

    get_tkts = client.get(f"/api/customer/tickets/{c_id}")
    assert get_tkts.status_code == 200
    assert len(get_tkts.json()["tickets"]) >= 1

    print("ALL CUSTOMER REST APIS PASSED SUCCESSFULLY!")


if __name__ == "__main__":
    test_customer_apis_suite()
