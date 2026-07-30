from typing import Optional
from fastapi import APIRouter, Depends, HTTPException, status
from pydantic import BaseModel
from sqlalchemy.orm import Session
from sqlalchemy import desc

from app.database.database import get_db
from app.models.notification import Notification
from app.services.notification_service import NotificationService

router = APIRouter(
    prefix="/notifications",
    tags=["Notifications"]
)


class SendNotificationPayload(BaseModel):
    user_id: int
    title: str
    message: str
    event_type: Optional[str] = "GENERAL"  # ORDER_UPDATE, PRODUCT_APPROVAL, FARMER_VERIFICATION, WITHDRAWAL_STATUS, SUPPORT_REPLY
    channel_email: Optional[bool] = True
    channel_sms: Optional[bool] = False
    channel_push: Optional[bool] = True


@router.get("/{user_id}")
def get_user_notifications(user_id: int, db: Session = Depends(get_db)):
    notifs = db.query(Notification).filter(Notification.user_id == user_id).order_by(desc(Notification.created_at)).all()
    unread_count = db.query(Notification).filter(Notification.user_id == user_id, Notification.is_read == False).count()
    return {
        "success": True,
        "unread_count": unread_count,
        "notifications": notifs
    }


@router.put("/{notification_id}/read")
def mark_notification_read(notification_id: int, db: Session = Depends(get_db)):
    notif = db.query(Notification).filter(Notification.id == notification_id).first()
    if not notif:
        raise HTTPException(status_code=404, detail="Notification not found")

    notif.is_read = True
    db.commit()
    return {"success": True, "message": "Notification marked as read"}


@router.put("/user/{user_id}/read-all")
def mark_all_notifications_read(user_id: int, db: Session = Depends(get_db)):
    db.query(Notification).filter(Notification.user_id == user_id, Notification.is_read == False).update({"is_read": True})
    db.commit()
    return {"success": True, "message": "All notifications marked as read"}


@router.post("/send")
def trigger_notification(payload: SendNotificationPayload, db: Session = Depends(get_db)):
    notif = NotificationService.send_notification(
        db=db,
        user_id=payload.user_id,
        title=payload.title,
        message=payload.message,
        event_type=payload.event_type,
        channel_email=payload.channel_email,
        channel_sms=payload.channel_sms,
        channel_push=payload.channel_push
    )
    return {"success": True, "message": "Notification dispatched", "notification_id": notif.id}
