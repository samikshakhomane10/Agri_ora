from sqlalchemy import Column, Integer, String, Float, DateTime, ForeignKey
from datetime import datetime
from app.database.database import Base


class Payment(Base):
    __tablename__ = "payments"

    id = Column(Integer, primary_key=True, index=True)
    order_id = Column(Integer, ForeignKey("orders.id"), index=True, nullable=False)
    user_id = Column(Integer, ForeignKey("users.id"), index=True, nullable=False)
    transaction_id = Column(String(100), unique=True, index=True, nullable=True)
    payment_gateway = Column(String(50), default="COD")  # Razorpay, Cashfree, UPI, COD
    amount = Column(Float, nullable=False)
    currency = Column(String(10), default="INR")
    status = Column(String(50), default="Pending", index=True)  # Pending, Success, Failed, Refunded
    created_at = Column(DateTime, default=datetime.utcnow)
