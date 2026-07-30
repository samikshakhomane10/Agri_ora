import sys
import os

sys.path.append(os.path.abspath(os.path.join(os.path.dirname(__file__), "..")))

from fastapi.testclient import TestClient
from backend.main import app

client = TestClient(app)

def test_full_checkout_and_place_order():
    print("Testing Full Checkout & Place Order Flow...")

    checkout_payload = {
        "user_id": 1,
        "shipping_address": "Dev Bhagat, Satav Patil Heights, Baif Road, Pune - 412207 (Ph: 8432724518)",
        "payment_method": "COD",
        "coupon_code": "HARVEST20",
        "items": [
            {
                "id": 101,
                "name": "Organic Red Tomatoes",
                "price": 40.0,
                "quantity": 2,
                "unit": "1 Kg",
                "farmer_name": "Ramesh Patil"
            }
        ]
    }

    # 1. Test POST /orders/checkout
    res1 = client.post("/orders/checkout", json=checkout_payload)
    print(f"POST /orders/checkout -> Status: {res1.status_code}, Response: {res1.json()}")
    assert res1.status_code == 200
    assert res1.json()["success"] is True
    order_id = res1.json()["order_id"]
    print(f"Order #{order_id} created successfully!")

    # 2. Test GET /orders/customer/1
    res_orders = client.get("/orders/customer/1")
    print(f"GET /orders/customer/1 -> Status: {res_orders.status_code}, Total Orders: {len(res_orders.json()['orders'])}")
    assert res_orders.status_code == 200
    assert len(res_orders.json()["orders"]) > 0

    print("ALL CHECKOUT & PLACE ORDER APIS PASSED 100% SUCCESSFULLY!")

if __name__ == "__main__":
    test_full_checkout_and_place_order()
