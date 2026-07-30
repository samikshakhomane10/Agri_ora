from fastapi.testclient import TestClient
from main import app

client = TestClient(app)


def test_order_management_suite():
    # 1. Test Enhanced Checkout with Breakdown (Taxes, Shipping, Coupon)
    chk_res = client.post(
        "/orders/checkout",
        json={
            "user_id": 1,
            "shipping_address": "Flat 402, Green Acres, Pune 411001",
            "payment_method": "ONLINE",
            "coupon_code": "FRESH20",
            "items": [
                {
                    "product_id": 1,
                    "name": "Organic Tomatoes",
                    "price": 60.0,
                    "quantity": 3,
                    "farmer_name": "Farmer Ramesh"
                }
            ]
        }
    )
    assert chk_res.status_code == 200
    chk_data = chk_res.json()
    assert chk_data["success"] is True
    order_id = chk_data["order_id"]
    assert "breakdown" in chk_data
    assert "tax_gst_5pct" in chk_data["breakdown"]

    # 2. Test Structured Invoice Generation
    inv_res = client.get(f"/orders/{order_id}/invoice")
    assert inv_res.status_code == 200
    inv_data = inv_res.json()
    assert inv_data["success"] is True
    assert "invoice_number" in inv_data["invoice"]

    # 3. Test Razorpay Payment Gateway Integration
    rzp_res = client.post(f"/orders/razorpay/create-order?amount=250.0&order_id={order_id}")
    assert rzp_res.status_code == 200

    verify_res = client.post(
        "/orders/razorpay/verify",
        json={
            "order_id": order_id,
            "razorpay_payment_id": "pay_TEST12345",
            "razorpay_order_id": rzp_res.json()["razorpay_order_id"],
            "razorpay_signature": "sig_TEST67890"
        }
    )
    assert verify_res.status_code == 200
    assert verify_res.json()["success"] is True

    print("ALL ORDER MANAGEMENT, INVOICE & PAYMENT GATEWAY APIS PASSED SUCCESSFULLY!")


if __name__ == "__main__":
    test_order_management_suite()
