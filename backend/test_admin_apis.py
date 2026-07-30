from fastapi.testclient import TestClient
from main import app
from app.services.auth_service import create_access_token
from app.database.database import SessionLocal
from app.models.user import User

client = TestClient(app)


def test_admin_apis_suite():
    # 1. Ensure an Admin user exists in DB
    db = SessionLocal()
    admin_user = db.query(User).filter(User.role == "admin").first()
    if not admin_user:
        admin_user = User(
            full_name="System Admin",
            email="admin@agriora.com",
            password="AdminPassword@123",
            role="admin"
        )
        db.add(admin_user)
        db.commit()
        db.refresh(admin_user)
    db.close()

    admin_token = create_access_token({"user_id": admin_user.id, "email": admin_user.email, "role": "admin"})
    headers = {"Authorization": f"Bearer {admin_token}"}

    # 2. Test Admin Dashboard Stats
    dash_res = client.get("/api/admin/dashboard", headers=headers)
    assert dash_res.status_code == 200
    dash_data = dash_res.json()
    assert dash_data["success"] is True
    assert "total_users" in dash_data["stats"]
    assert "total_revenue" in dash_data["stats"]

    # 3. Test Users List
    users_res = client.get("/api/admin/users", headers=headers)
    assert users_res.status_code == 200
    assert "users" in users_res.json()

    # 4. Test Categories CRUD
    cat_res = client.post(
        "/api/admin/categories",
        json={"name": "Exotic Fruits", "slug": "exotic-fruits", "icon": "🥑", "is_featured": True},
        headers=headers
    )
    assert cat_res.status_code == 200
    cat_id = cat_res.json()["category"]["id"]

    get_cats = client.get("/api/admin/categories", headers=headers)
    assert get_cats.status_code == 200

    del_cat = client.delete(f"/api/admin/categories/{cat_id}", headers=headers)
    assert del_cat.status_code == 200

    # 5. Test Coupons CRUD
    coupon_res = client.post(
        "/api/admin/coupons",
        json={"code": "FRESH30", "discount_type": "PERCENTAGE", "discount_value": 30.0},
        headers=headers
    )
    assert coupon_res.status_code == 200
    coupon_id = coupon_res.json()["coupon"]["id"]

    del_coupon = client.delete(f"/api/admin/coupons/{coupon_id}", headers=headers)
    assert del_coupon.status_code == 200

    # 6. Test Broadcast Notifications
    broadcast_res = client.post(
        "/api/admin/notifications/broadcast",
        json={"title": "Season Discount!", "message": "Get 20% off on all organic fruits today."},
        headers=headers
    )
    assert broadcast_res.status_code == 200

    print("ALL ADMIN REST APIs PASSED SUCCESSFULLY!")


if __name__ == "__main__":
    test_admin_apis_suite()
