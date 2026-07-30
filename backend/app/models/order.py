from sqlalchemy import Column, Integer, String, Float, DateTime, ForeignKey, Text
from datetime import datetime
from app.database.database import Base


class Order(Base):
    __tablename__ = "orders"

    id = Column(Integer, primary_key=True, index=True)
    user_id = Column(Integer, index=True, nullable=False)
    total_amount = Column(Float, nullable=False)
    status = Column(String(50), default="Confirmed")  # Confirmed, Packed, Out for Delivery, Delivered, Cancelled
    payment_method = Column(String(50), default="COD")  # COD, ONLINE
    payment_status = Column(String(50), default="Pending")  # Pending, Paid, Failed
    shipping_address = Column(Text, nullable=True)
    created_at = Column(DateTime, default=datetime.utcnow)


class OrderItem(Base):
    __tablename__ = "order_items"

    id = Column(Integer, primary_key=True, index=True)
    order_id = Column(Integer, index=True, nullable=False)
    product_id = Column(Integer, index=True, nullable=False)
    product_name = Column(String(100), nullable=True)
    farmer_id = Column(Integer, index=True, nullable=True)
    farmer_name = Column(String(100), nullable=True)
    quantity = Column(Integer, default=1)
    price_per_unit = Column(Float, nullable=False)
    image = Column(String(255), nullable=True)
