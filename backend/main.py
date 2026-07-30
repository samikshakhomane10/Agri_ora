from fastapi import FastAPI, Depends
from fastapi.middleware.cors import CORSMiddleware

from app.database.database import Base, engine, SessionLocal, get_db


# Import Models
from app.models.user import User
from app.models.product import Product, ProductImage
from app.models.farmer import Farmer
from app.models.cart import Cart
from app.models.market import MarketPrice
from app.models.wishlist import Wishlist
from app.models.order import Order, OrderItem
from app.models.address import Address
from app.models.review import Review
from app.models.notification import Notification
from app.models.category import Category
from app.models.inventory import Inventory
from app.models.payment import Payment
from app.models.delivery import Delivery
from app.models.coupon import Coupon
from app.models.farmer_finance import (
    FarmerVerification,
    FarmerDocument,
    FarmerBankDetail,
    FarmerEarning,
    WithdrawalRequest,
)
from app.models.support import SupportTicket, ContactMessage
from app.models.cms import Banner, FeaturedProduct, FeaturedFarmer
from app.models.recently_viewed import RecentlyViewed


# Import Routers
from app.api.root import router as root_router
from app.api.users import router as users_router
from app.api.auth import router as auth_router
from app.api.products import router as products_router
from app.api.farmers import router as farmers_router
from app.api.cart import router as cart_router
from app.api.market import router as market_router
from app.api.customer import router as customer_router
from app.api.dashboard import router as dashboard_router
from app.api.wishlist import router as wishlist_router
from app.api.orders import router as orders_router
from app.api.addresses import router as addresses_router
from app.api.reviews import router as reviews_router
from app.api.notifications import router as notifications_router
from app.api.admin_management import router as admin_management_router
from app.api.farmer_dashboard import router as farmer_dashboard_router
from app.api.marketplace import router as marketplace_router


# Create Database Tables
Base.metadata.create_all(bind=engine)

# Seed default farmer account for login testing

def seed_default_farmer():
    db = SessionLocal()
    try:
        existing = db.query(User).filter(User.email == "pomanesanskruti@gmail.com").first()
        if not existing:
            db.add(User(
                full_name="Pomanesanskruti",
                email="pomanesanskruti@gmail.com",
                password="Sanskruti@123",
                role="farmer"
            ))
            db.commit()
        elif existing.password != "Sanskruti@123":
            existing.password = "Sanskruti@123"
            db.commit()
    finally:
        db.close()

seed_default_farmer()

app = FastAPI(
    title="AgriOra API",
    description="Farmer to Customer Marketplace",
    version="1.0.0"
)


# CORS
app.add_middleware(
    CORSMiddleware,
    allow_origins=[],
    allow_origin_regex=r"https?://(localhost|127\.0\.0\.1)(:\d+)?",
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)


from app.models.profile import Profile
from app.models.settings import Settings
from app.api.farmer_core import router as farmer_core_router
from fastapi.staticfiles import StaticFiles
import os

# Include API Routers
app.include_router(root_router)
app.include_router(users_router)
app.include_router(auth_router)
app.include_router(customer_router)
app.include_router(products_router)
app.include_router(farmers_router)

# Cart, Market, Wishlist, Orders, Addresses, Reviews & Dashboard APIs
app.include_router(cart_router)
app.include_router(market_router)
app.include_router(wishlist_router)
app.include_router(dashboard_router)
app.include_router(orders_router)
app.include_router(addresses_router)
app.include_router(reviews_router)
app.include_router(notifications_router)
app.include_router(admin_management_router)
app.include_router(farmer_dashboard_router)
app.include_router(marketplace_router)
app.include_router(farmer_core_router)

uploads_dir = os.path.join(os.path.dirname(__file__), "uploads")
os.makedirs(uploads_dir, exist_ok=True)
app.mount("/uploads", StaticFiles(directory=uploads_dir), name="uploads")

@app.get("/api/subcategories")
def get_subcategories_alias(q: str = None, category: str = None, sort_by: str = "most_products", db = Depends(get_db)):
    from app.api.marketplace import get_subcategories
    return get_subcategories(q=q, category=category, sort_by=sort_by, db=db)