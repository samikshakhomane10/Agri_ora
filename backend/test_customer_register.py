import random
import uuid
from fastapi.testclient import TestClient
from main import app

client = TestClient(app)


def test_customer_registration_flow():
    rand_num = random.randint(1000000, 9999999)
    unique_suffix = uuid.uuid4().hex[:6]
    test_email = f"test_customer_{unique_suffix}@example.com"
    test_phone = f"98{rand_num:07d}1"
    test_password = "Password@123"
    test_name = "Test Customer"

    # 1. Valid Registration
    reg_response = client.post(
        "/api/customer/register",
        json={
            "name": test_name,
            "email": test_email,
            "phone": test_phone,
            "password": test_password
        }
    )

    print("Reg status:", reg_response.status_code)
    print("Reg json:", reg_response.json())

    assert reg_response.status_code == 201
    assert reg_response.json()["success"] is True
    assert reg_response.json()["message"] == "Registration successful."

    # 2. Rejection of duplicate email
    dup_email_res = client.post(
        "/api/customer/register",
        json={
            "name": "Other Name",
            "email": test_email,
            "phone": f"99{rand_num:07d}2",
            "password": test_password
        }
    )
    assert dup_email_res.status_code == 400
    assert dup_email_res.json()["success"] is False
    assert dup_email_res.json()["message"] == "Email already exists."

    # 3. Rejection of duplicate phone number
    dup_phone_res = client.post(
        "/api/customer/register",
        json={
            "name": "Other Name",
            "email": f"other_{unique_suffix}@example.com",
            "phone": test_phone,
            "password": test_password
        }
    )
    assert dup_phone_res.status_code == 400
    assert dup_phone_res.json()["success"] is False
    assert dup_phone_res.json()["message"] == "Phone number already exists."

    # 4. Short password validation
    short_pass_res = client.post(
        "/api/customer/register",
        json={
            "name": "Short Pass User",
            "email": f"short_{unique_suffix}@example.com",
            "phone": f"97{rand_num:07d}3",
            "password": "123"
        }
    )
    assert short_pass_res.status_code == 400
    assert short_pass_res.json()["success"] is False
    assert "at least 8 characters" in short_pass_res.json()["message"]

    # 5. Immediate Login test with newly created credentials
    login_res = client.post(
        "/auth/login",
        json={
            "email": test_email,
            "password": test_password
        }
    )
    assert login_res.status_code == 200
    assert login_res.json()["email"] == test_email
    assert login_res.json()["role"] == "customer"

    print("ALL BACKEND REGISTRATION TESTS PASSED!")


if __name__ == "__main__":
    test_customer_registration_flow()
