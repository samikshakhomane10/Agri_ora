from sqlalchemy import Column, Integer, String, Float, Boolean, DateTime, ForeignKey, inspect, text
from datetime import datetime
from app.database.database import Base, engine


class Product(Base):
    __tablename__ = "products"

    id = Column(Integer, primary_key=True, index=True)
    name = Column(String(100), nullable=False, index=True)
    category = Column(String(50), index=True)
    price = Column(Float, nullable=False, index=True)
    discount_percent = Column(Float, default=0.0)
    quantity = Column(Integer, default=0)
    image = Column(String(255))
    farmer_name = Column(String(100))
    location = Column(String(100))
    description = Column(String(500), nullable=True, default="")
    unit = Column(String(20), nullable=True, default="kg")
    variants = Column(String(255), nullable=True, default="")  # e.g. "500g, 1kg, 5kg"
    is_organic = Column(Boolean, default=True)
    is_seasonal = Column(Boolean, default=False)
    approval_status = Column(String(50), default="Approved", index=True)  # Pending, Approved, Rejected
    farmer_id = Column(Integer, ForeignKey("farmers.id"), nullable=True, index=True, default=None)
    category_id = Column(Integer, ForeignKey("categories.id"), nullable=True, index=True, default=None)
    created_at = Column(DateTime, default=datetime.utcnow)
    updated_at = Column(DateTime, default=datetime.utcnow, onupdate=datetime.utcnow)


class ProductImage(Base):
    __tablename__ = "product_images"

    id = Column(Integer, primary_key=True, index=True)
    product_id = Column(Integer, ForeignKey("products.id"), index=True, nullable=False)
    image_url = Column(String(255), nullable=False)
    is_primary = Column(Boolean, default=False)
    created_at = Column(DateTime, default=datetime.utcnow)


def ensure_product_columns():
    inspector = inspect(engine)

    if "products" not in inspector.get_table_names():
        return

    existing_columns = {column["name"] for column in inspector.get_columns("products")}

    with engine.begin() as conn:
        if "description" not in existing_columns:
            conn.execute(text("ALTER TABLE products ADD COLUMN description VARCHAR(500)"))
        if "unit" not in existing_columns:
            conn.execute(text("ALTER TABLE products ADD COLUMN unit VARCHAR(20)"))
        if "farmer_id" not in existing_columns:
            conn.execute(text("ALTER TABLE products ADD COLUMN farmer_id INT"))
        if "category_id" not in existing_columns:
            conn.execute(text("ALTER TABLE products ADD COLUMN category_id INT"))
        if "discount_percent" not in existing_columns:
            conn.execute(text("ALTER TABLE products ADD COLUMN discount_percent FLOAT DEFAULT 0.0"))
        if "variants" not in existing_columns:
            conn.execute(text("ALTER TABLE products ADD COLUMN variants VARCHAR(255) DEFAULT ''"))
        if "is_organic" not in existing_columns:
            conn.execute(text("ALTER TABLE products ADD COLUMN is_organic TINYINT(1) DEFAULT 1"))
        if "is_seasonal" not in existing_columns:
            conn.execute(text("ALTER TABLE products ADD COLUMN is_seasonal TINYINT(1) DEFAULT 0"))
        if "approval_status" not in existing_columns:
            conn.execute(text("ALTER TABLE products ADD COLUMN approval_status VARCHAR(50) DEFAULT 'Approved'"))
        if "created_at" not in existing_columns:
            conn.execute(text("ALTER TABLE products ADD COLUMN created_at DATETIME DEFAULT CURRENT_TIMESTAMP"))
        if "updated_at" not in existing_columns:
            conn.execute(text("ALTER TABLE products ADD COLUMN updated_at DATETIME DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP"))


ensure_product_columns()