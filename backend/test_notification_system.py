from fastapi.testclient import TestClient
from main import app

client = TestClient(app)


def test_notification_system_suite():
    # 1. Dispatch Multi-Channel Notifications for triggers
    triggers = [
        ("ORDER_UPDATE", "Order #101 Out for Delivery 🚚", "Your organic produce is out for delivery with Farm Express."),
        ("PRODUCT_APPROVAL", "Product Approved ✅", "Your Organic Alphonso Mangoes listing is now live on marketplace."),
        ("FARMER_VERIFICATION", "Verification Approved 🎉", "Your farmer profile & land records have been verified."),
        ("WITHDRAWAL_STATUS", "Payout Processed 💰", "Your withdrawal request of ₹5,000 has been transferred to SBI account."),
        ("SUPPORT_REPLY", "Support Reply Received 💬", "Admin responded to your inquiry regarding shipment tracking.")
    ]

    notif_ids = []
    for evt, title, msg in triggers:
        send_res = client.post(
            "/notifications/send",
            json={
                "user_id": 1,
                "title": title,
                "message": msg,
                "event_type": evt,
                "channel_email": True,
                "channel_sms": True,
                "channel_push": True
            }
        )
        assert send_res.status_code == 200
        assert send_res.json()["success"] is True
        notif_ids.append(send_res.json()["notification_id"])

    # 2. Fetch User Notifications List & Unread Count
    get_res = client.get("/notifications/1")
    assert get_res.status_code == 200
    g_data = get_res.json()
    assert g_data["success"] is True
    assert g_data["unread_count"] >= 5

    # 3. Mark Single Notification Read
    read_res = client.put(f"/notifications/{notif_ids[0]}/read")
    assert read_res.status_code == 200

    # 4. Mark All Notifications Read
    read_all_res = client.put("/notifications/user/1/read-all")
    assert read_all_res.status_code == 200
    assert read_all_res.json()["success"] is True

    print("ALL MULTI-CHANNEL NOTIFICATION SYSTEM APIS PASSED SUCCESSFULLY!")


if __name__ == "__main__":
    test_notification_system_suite()
