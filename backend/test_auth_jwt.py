import uuid
from fastapi.testclient import TestClient
from main import app
from app.services.auth_service import hash_password, create_access_token

client = TestClient(app)


def test_auth_jwt_system():
    test_email = f"authtester_{uuid.uuid4().hex[:6]}@example.com"

    # 1. Test Customer Register -> returns access_token & refresh_token
    reg_res = client.post(
        "/api/customer/register",
        json={
            "name": "Auth Tester",
            "email": test_email,
            "phone": f"98{uuid.uuid4().int % 100000000:08d}",
            "password": "Password@123"
        }
    )
    assert reg_res.status_code == 201
    reg_data = reg_res.json()
    assert "access_token" in reg_data
    assert "refresh_token" in reg_data
    cust_token = reg_data["access_token"]
    cust_user_id = reg_data["user_id"]

    # 2. Test Login -> returns access_token
    login_res = client.post(
        "/auth/login",
        json={"email": test_email, "password": "Password@123"}
    )
    assert login_res.status_code == 200
    assert "access_token" in login_res.json()

    # 3. Test Refresh Token
    refresh_res = client.post(
        "/auth/refresh",
        json={"refresh_token": reg_data["refresh_token"]}
    )
    assert refresh_res.status_code == 200
    assert "access_token" in refresh_res.json()

    # 4. Test Role Permission Middleware (Customer accessing Admin Route -> 403 Forbidden)
    admin_attempt = client.put(
        f"/api/admin/users/{cust_user_id}/role",
        json={"new_role": "farmer"},
        headers={"Authorization": f"Bearer {cust_token}"}
    )
    assert admin_attempt.status_code == 403

    # 5. Admin Token with Admin role in DB -> Success
    from app.database.database import SessionLocal
    from app.models.user import User
    db_session = SessionLocal()
    admin_user = db_session.query(User).filter(User.email == test_email).first()
    admin_user.role = "admin"
    db_session.commit()
    db_session.close()

    admin_token = create_access_token({"user_id": cust_user_id, "email": test_email, "role": "admin"})
    admin_success = client.put(
        f"/api/admin/users/{cust_user_id}/role",
        json={"new_role": "farmer"},
        headers={"Authorization": f"Bearer {admin_token}"}
    )
    assert admin_success.status_code == 200
    assert admin_success.json()["success"] is True

    print("ALL JWT AUTH & ROLE PERMISSION TESTS PASSED!")


if __name__ == "__main__":
    test_auth_jwt_system()
