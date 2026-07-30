from sqlalchemy import Column, Integer, String, Float
from app.database.database import Base


class MarketPrice(Base):
    __tablename__ = "market_prices"

    id = Column(Integer, primary_key=True, index=True)
    crop_name = Column(String(100), nullable=False)
    market_name = Column(String(100), nullable=False)
    price = Column(Float, nullable=False)