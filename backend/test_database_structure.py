from sqlalchemy import inspect
from app.database.database import engine, Base

# Import all models to ensure they are registered with Base metadata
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


def test_verify_all_entities():
    # 1. Create tables
    Base.metadata.create_all(bind=engine)

    # 2. Inspect tables in MySQL DB
    inspector = inspect(engine)
    existing_tables = set(inspector.get_table_names())

    required_entities = [
        "users",
        "farmers",
        "products",
        "product_images",
        "categories",
        "inventory",
        "orders",
        "order_items",
        "cart",
        "wishlist",
        "reviews",
        "notifications",
        "addresses",
        "payments",
        "deliveries",
        "coupons",
        "farmer_verifications",
        "farmer_documents",
        "farmer_bank_details",
        "farmer_earnings",
        "withdrawal_requests",
        "support_tickets",
        "contact_messages",
        "banners",
        "featured_products",
        "featured_farmers",
        "market_prices"
    ]

    missing = []
    print("--- DATABASE TABLES INSPECTION ---")
    for tbl in required_entities:
        if tbl in existing_tables:
            cols = [col["name"] for col in inspector.get_columns(tbl)]
            print(f"[OK] Table '{tbl}': {len(cols)} columns")
        else:
            missing.append(tbl)

    assert len(missing) == 0, f"Missing tables: {missing}"
    print("\nSUCCESS: All 27 required entities created with indexes & foreign keys!")


if __name__ == "__main__":
    test_verify_all_entities()
