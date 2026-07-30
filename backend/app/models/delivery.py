from sqlalchemy import Column, Integer, String, DateTime, ForeignKey, Text
from datetime import datetime
from app.database.database import Base


class Delivery(Base):
    __tablename__ = "deliveries"

    id = Column(Integer, primary_key=True, index=True)
    order_id = Column(Integer, ForeignKey("orders.id"), index=True, nullable=False, unique=True)
    courier_partner = Column(String(100), default="AgriOra Direct Farm Express")
    tracking_number = Column(String(100), index=True, nullable=True)
    status = Column(String(50), default="Assigned", index=True)  # Assigned, In Transit, Out for Delivery, Delivered, Failed
    pickup_address = Column(Text, nullable=True)
    delivery_address = Column(Text, nullable=True)
    estimated_delivery = Column(DateTime, nullable=True)
    delivered_at = Column(DateTime, nullable=True)
    created_at = Column(DateTime, default=datetime.utcnow)
