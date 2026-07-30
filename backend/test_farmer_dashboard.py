import uuid
from fastapi.testclient import TestClient
from main import app
from app.services.auth_service import create_access_token
from app.database.database import SessionLocal
from app.models.farmer import Farmer
from app.models.user import User

client = TestClient(app)


def test_farmer_dashboard_apis():
    db = SessionLocal()
    # 1. Setup Farmer A and Farmer B in DB
    farmer_a_user = User(
        full_name="Farmer Ramesh",
        email=f"ramesh_{uuid.uuid4().hex[:6]}@example.com",
        password="Password@123",
        role="farmer"
    )
    farmer_b_user = User(
        full_name="Farmer Suresh",
        email=f"suresh_{uuid.uuid4().hex[:6]}@example.com",
        password="Password@123",
        role="farmer"
    )
    db.add(farmer_a_user)
    db.add(farmer_b_user)
    db.commit()

    farmer_a = Farmer(name="Farmer Ramesh Store", village="Junnar", district="Pune", mobile="9822110011", email=farmer_a_user.email)
    farmer_b = Farmer(name="Farmer Suresh Store", village="Baramati", district="Pune", mobile="9822110022", email=farmer_b_user.email)
    db.add(farmer_a)
    db.add(farmer_b)
    db.commit()

    fa_id = farmer_a.id
    fb_id = farmer_b.id
    fa_user_id = farmer_a_user.id
    fb_user_id = farmer_b_user.id
    db.close()

    fa_token = create_access_token({"user_id": fa_user_id, "email": farmer_a_user.email, "role": "farmer"})
    fb_token = create_access_token({"user_id": fb_user_id, "email": farmer_b_user.email, "role": "farmer"})

    headers_a = {"Authorization": f"Bearer {fa_token}"}
    headers_b = {"Authorization": f"Bearer {fb_token}"}

    # 2. Test Farmer Dashboard Metrics
    dash_res = client.get(f"/api/farmer/dashboard/{fa_id}", headers=headers_a)
    assert dash_res.status_code == 200
    assert dash_res.json()["success"] is True

    # 3. Create Product for Farmer A (with gallery images, variants, organic & seasonal badges)
    prod_res = client.post(
        "/api/farmer/products",
        json={
            "farmer_id": fa_id,
            "name": "Organic Alphonsos",
            "category": "Fruits",
            "price": 450.0,
            "discount_percent": 10.0,
            "quantity": 50,
            "unit": "box",
            "variants": "1 Dozen, 2 Dozen",
            "is_organic": True,
            "is_seasonal": True,
            "image": "https://images.unsplash.com/photo-1553279768-865429fa0078?w=400",
            "images": [
                "https://images.unsplash.com/photo-1553279768-865429fa0078?w=400",
                "https://images.unsplash.com/photo-1591073113125-e46713c829ed?w=400"
            ]
        },
        headers=headers_a
    )
    assert prod_res.status_code == 200
    p_id = prod_res.json()["product_id"]

    # 4. Multi-Tenant Isolation Check (Farmer B attempting to edit Farmer A's product -> 403 Forbidden)
    illegal_edit = client.put(
        f"/api/farmer/products/{p_id}",
        json={"farmer_id": fb_id, "price": 10.0},
        headers=headers_b
    )
    assert illegal_edit.status_code == 403

    # 5. Farmer A Bank Details & Withdrawal
    bank_res = client.post(
        f"/api/farmer/bank/{fa_id}",
        json={
            "account_holder_name": "Ramesh Patil",
            "bank_name": "State Bank of India",
            "account_number": "30192837465",
            "ifsc_code": "SBIN0001234",
            "upi_id": "ramesh@sbi"
        },
        headers=headers_a
    )
    assert bank_res.status_code == 200

    withdraw_res = client.post(
        f"/api/farmer/withdraw/{fa_id}",
        json={"amount": 2500.0},
        headers=headers_a
    )
    assert withdraw_res.status_code == 200

    print("ALL FARMER STORE & DASHBOARD APIS PASSED SUCCESSFULLY!")


if __name__ == "__main__":
    test_farmer_dashboard_apis()
