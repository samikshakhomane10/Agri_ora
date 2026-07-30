from sqlalchemy import Column, Integer, DateTime, ForeignKey
from datetime import datetime
from app.database.database import Base


class RecentlyViewed(Base):
    __tablename__ = "recently_viewed"

    id = Column(Integer, primary_key=True, index=True)
    user_id = Column(Integer, ForeignKey("users.id"), index=True, nullable=False)
    product_id = Column(Integer, ForeignKey("products.id"), index=True, nullable=False)
    viewed_at = Column(DateTime, default=datetime.utcnow, onupdate=datetime.utcnow)
