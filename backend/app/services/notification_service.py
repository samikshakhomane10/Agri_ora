import logging
from typing import Optional
from sqlalchemy.orm import Session
from app.models.notification import Notification
from app.models.user import User

logger = logging.getLogger("agriora.notifications")


class NotificationService:
    @staticmethod
    def send_notification(
        db: Session,
        user_id: int,
        title: str,
        message: str,
        event_type: str = "GENERAL",  # ORDER_UPDATE, PRODUCT_APPROVAL, FARMER_VERIFICATION, WITHDRAWAL_STATUS, SUPPORT_REPLY
        channel_email: bool = True,
        channel_sms: bool = False,
        channel_push: bool = True
    ):
        """
        Multi-Channel Notification Dispatcher:
        1. In-App Notification (Database)
        2. Email Dispatcher Architecture
        3. SMS Gateway Architecture (Twilio/MSG91)
        4. Web Push / FCM Push Architecture
        """
        # 1. In-App Persistent Notification
        notif = Notification(
            user_id=user_id,
            title=title,
            message=message
        )
        db.add(notif)
        db.commit()
        db.refresh(notif)

        user = db.query(User).filter(User.id == user_id).first()
        user_email = user.email if user else "user@agriora.com"
        user_phone = user.phone if user else "9999999999"

        # 2. Email Notification Architecture
        if channel_email:
            NotificationService._send_email_architecture(user_email, title, message)

        # 3. SMS Notification Architecture
        if channel_sms:
            NotificationService._send_sms_architecture(user_phone, message)

        # 4. Web Push / FCM Push Architecture
        if channel_push:
            NotificationService._send_push_architecture(user_id, title, message)

        return notif

    @staticmethod
    def _send_email_architecture(to_email: str, subject: str, body: str):
        # Email Dispatcher Log Architecture (SMTP / SendGrid / Amazon SES)
        logger.info(f"[EMAIL DISPATCH] To: {to_email} | Subject: {subject}")

    @staticmethod
    def _send_sms_architecture(to_phone: str, text: str):
        # SMS Gateway Architecture (Twilio / MSG91)
        logger.info(f"[SMS DISPATCH] To: {to_phone} | Message: {text}")

    @staticmethod
    def _send_push_architecture(user_id: int, title: str, body: str):
        # Web Push / FCM Push Architecture
        logger.info(f"[PUSH DISPATCH] User: {user_id} | Title: {title}")
