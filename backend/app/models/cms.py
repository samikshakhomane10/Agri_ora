from sqlalchemy import Column, Integer, String, Boolean, DateTime, ForeignKey
from datetime import datetime
from app.database.database import Base


class Banner(Base):
    __tablename__ = "banners"

    id = Column(Integer, primary_key=True, index=True)
    title = Column(String(150), nullable=False)
    subtitle = Column(String(255), nullable=True)
    image_url = Column(String(255), nullable=False)
    link_url = Column(String(255), nullable=True)
    position = Column(String(50), default="HomeHero")  # HomeHero, CategoryTop, PromoFooter
    priority = Column(Integer, default=0)
    is_active = Column(Boolean, default=True)
    created_at = Column(DateTime, default=datetime.utcnow)


class FeaturedProduct(Base):
    __tablename__ = "featured_products"

    id = Column(Integer, primary_key=True, index=True)
    product_id = Column(Integer, ForeignKey("products.id"), index=True, nullable=False, unique=True)
    priority = Column(Integer, default=0)
    tag = Column(String(50), default="Featured")  # Best Seller, Seasonal, Organic
    created_at = Column(DateTime, default=datetime.utcnow)


class FeaturedFarmer(Base):
    __tablename__ = "featured_farmers"

    id = Column(Integer, primary_key=True, index=True)
    farmer_id = Column(Integer, ForeignKey("farmers.id"), index=True, nullable=False, unique=True)
    priority = Column(Integer, default=0)
    badge_title = Column(String(50), default="Verified Top Producer")
    created_at = Column(DateTime, default=datetime.utcnow)
