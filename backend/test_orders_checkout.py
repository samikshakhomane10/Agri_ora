from fastapi.testclient import TestClient
from main import app

client = TestClient(app)


def test_checkout_and_orders_flow():
    # 1. Add Address
    addr_res = client.post(
        "/addresses/add",
        json={
            "user_id": 99,
            "full_name": "Test User",
            "phone": "9876543210",
            "flat_house": "Flat 402, Green Acres",
            "area_street": "MG Road",
            "city": "Pune",
            "state": "Maharashtra",
            "pincode": "411001",
            "is_default": True
        }
    )
    assert addr_res.status_code == 200
    assert addr_res.json()["success"] is True

    # 2. Checkout Order
    checkout_res = client.post(
        "/orders/checkout",
        json={
            "user_id": 99,
            "shipping_address": "Flat 402, Green Acres, MG Road, Pune - 411001",
            "payment_method": "COD",
            "items": [
                {
                    "id": 101,
                    "product_name": "Organic Tomatoes",
                    "price": 40.0,
                    "quantity": 2,
                    "unit": "kg",
                    "farmer_name": "Rameshwar Patil",
                    "farmer_id": 1
                }
            ]
        }
    )
    assert checkout_res.status_code == 200
    assert checkout_res.json()["success"] is True
    assert checkout_res.json()["total_amount"] == 80.0

    # 3. Get Orders
    orders_res = client.get("/orders/customer/99")
    assert orders_res.status_code == 200
    assert len(orders_res.json()["orders"]) >= 1

    # 4. Get Notifications
    notif_res = client.get("/notifications/99")
    assert notif_res.status_code == 200
    assert notif_res.json()["unread_count"] >= 1

    print("ALL E-COMMERCE ORDERS & CHECKOUT BACKEND TESTS PASSED!")


if __name__ == "__main__":
    test_checkout_and_orders_flow()
