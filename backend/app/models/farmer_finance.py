from sqlalchemy import Column, Integer, String, Float, Boolean, DateTime, ForeignKey, Text
from datetime import datetime
from app.database.database import Base


class FarmerVerification(Base):
    __tablename__ = "farmer_verifications"

    id = Column(Integer, primary_key=True, index=True)
    farmer_id = Column(Integer, ForeignKey("farmers.id"), index=True, nullable=False, unique=True)
    status = Column(String(50), default="Pending", index=True)  # Pending, Approved, Rejected
    land_records_verified = Column(Boolean, default=False)
    identity_verified = Column(Boolean, default=False)
    bank_verified = Column(Boolean, default=False)
    notes = Column(Text, nullable=True)
    reviewed_at = Column(DateTime, nullable=True)
    created_at = Column(DateTime, default=datetime.utcnow)


class FarmerDocument(Base):
    __tablename__ = "farmer_documents"

    id = Column(Integer, primary_key=True, index=True)
    farmer_id = Column(Integer, ForeignKey("farmers.id"), index=True, nullable=False)
    document_type = Column(String(50), nullable=False)  # Aadhar, PAN, 7/12 Land Record, Kisan Card
    document_number = Column(String(100), nullable=True)
    document_url = Column(String(255), nullable=False)
    verification_status = Column(String(50), default="Pending")  # Pending, Verified, Rejected
    uploaded_at = Column(DateTime, default=datetime.utcnow)


class FarmerBankDetail(Base):
    __tablename__ = "farmer_bank_details"

    id = Column(Integer, primary_key=True, index=True)
    farmer_id = Column(Integer, ForeignKey("farmers.id"), index=True, nullable=False, unique=True)
    account_holder_name = Column(String(100), nullable=False)
    bank_name = Column(String(100), nullable=False)
    account_number = Column(String(50), nullable=False)
    ifsc_code = Column(String(20), nullable=False)
    upi_id = Column(String(100), nullable=True)
    is_verified = Column(Boolean, default=False)
    created_at = Column(DateTime, default=datetime.utcnow)


class FarmerEarning(Base):
    __tablename__ = "farmer_earnings"

    id = Column(Integer, primary_key=True, index=True)
    farmer_id = Column(Integer, ForeignKey("farmers.id"), index=True, nullable=False)
    order_id = Column(Integer, ForeignKey("orders.id"), index=True, nullable=False)
    gross_amount = Column(Float, nullable=False)
    platform_commission = Column(Float, default=0.0)
    net_earning = Column(Float, nullable=False)
    created_at = Column(DateTime, default=datetime.utcnow)


class WithdrawalRequest(BaseModel := Base):
    __tablename__ = "withdrawal_requests"

    id = Column(Integer, primary_key=True, index=True)
    farmer_id = Column(Integer, ForeignKey("farmers.id"), index=True, nullable=False)
    amount = Column(Float, nullable=False)
    status = Column(String(50), default="Requested", index=True)  # Requested, Processing, Paid, Rejected
    payout_transaction_id = Column(String(100), nullable=True)
    paid_at = Column(DateTime, nullable=True)
    created_at = Column(DateTime, default=datetime.utcnow)
