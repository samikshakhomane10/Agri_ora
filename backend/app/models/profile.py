from sqlalchemy import Column, Integer, String, Float, Text, DateTime
from datetime import datetime
from app.database.database import Base


class Profile(Base):
    __tablename__ = "profiles"

    id = Column(Integer, primary_key=True, index=True)
    user_id = Column(Integer, index=True, nullable=False)
    phone = Column(String(30), nullable=True, default="")
    experience = Column(String(50), nullable=True, default="5 Years")
    location = Column(String(255), nullable=True, default="Nashik, Maharashtra")
    rating = Column(Float, nullable=True, default=4.9)
    bio = Column(Text, nullable=True, default="Passionate organic farmer dedicated to sustainable agriculture and high quality harvests.")
    image = Column(Text, nullable=True, default="")
    created_at = Column(DateTime, default=datetime.utcnow)
    updated_at = Column(DateTime, default=datetime.utcnow, onupdate=datetime.utcnow)
