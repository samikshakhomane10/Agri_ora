from typing import Optional, List
from fastapi import APIRouter, Depends, HTTPException, status
from pydantic import BaseModel
from sqlalchemy.orm import Session
from sqlalchemy import func
from datetime import datetime

from app.database.database import get_db
from app.models.farmer import Farmer
from app.models.product import Product, ProductImage
from app.models.order import Order, OrderItem
from app.models.inventory import Inventory
from app.models.review import Review
from app.models.notification import Notification
from app.models.farmer_finance import (
    FarmerBankDetail,
    FarmerEarning,
    WithdrawalRequest,
    FarmerVerification
)
from app.services.auth_service import require_farmer, get_current_user

router = APIRouter(
    prefix="/api/farmer",
    tags=["Farmer Store & Dashboard"],
    dependencies=[Depends(require_farmer)]
)


# --- PAYLOAD SCHEMAS ---

class ProductCreatePayload(BaseModel):
    farmer_id: int
    name: str
    category: str
    price: float
    discount_percent: Optional[float] = 0.0
    quantity: int = 10
    unit: Optional[str] = "kg"
    description: Optional[str] = ""
    variants: Optional[str] = "500g, 1kg, 5kg"
    is_organic: Optional[bool] = True
    is_seasonal: Optional[bool] = False
    image: Optional[str] = ""
    images: Optional[List[str]] = []


class ProductUpdatePayload(BaseModel):
    farmer_id: int
    name: Optional[str] = None
    category: Optional[str] = None
    price: Optional[float] = None
    discount_percent: Optional[float] = None
    quantity: Optional[int] = None
    unit: Optional[str] = None
    description: Optional[str] = None
    variants: Optional[str] = None
    is_organic: Optional[bool] = None
    is_seasonal: Optional[bool] = None
    image: Optional[str] = None


class ProfileUpdatePayload(BaseModel):
    name: Optional[str] = None
    village: Optional[str] = None
    district: Optional[str] = None
    mobile: Optional[str] = None


class BankDetailPayload(BaseModel):
    account_holder_name: str
    bank_name: str
    account_number: str
    ifsc_code: str
    upi_id: Optional[str] = ""


class WithdrawalPayload(BaseModel):
    amount: float


# --- 1. FARMER DASHBOARD METRICS ---

@router.get("/dashboard/{farmer_id}")
def get_farmer_dashboard(farmer_id: int, db: Session = Depends(get_db)):
    farmer = db.query(Farmer).filter(Farmer.id == farmer_id).first()
    if not farmer:
        raise HTTPException(status_code=404, detail="Farmer store not found")

    # 1. Total products owned by this farmer
    products = db.query(Product).filter(Product.farmer_id == farmer_id).all()
    product_ids = [p.id for p in products]

    # 2. Sales & Revenue metrics from order items
    order_items = []
    if product_ids:
        order_items = db.query(OrderItem).filter(OrderItem.product_id.in_(product_ids)).all()

    total_sales_count = sum(item.quantity for item in order_items)
    gross_revenue = sum(item.price_per_unit * item.quantity for item in order_items)

    # 3. Pending orders count
    order_ids = list(set(item.order_id for item in order_items))
    pending_orders_count = 0
    if order_ids:
        pending_orders_count = db.query(Order).filter(Order.id.in_(order_ids), Order.status == "Confirmed").count()

    # 4. Total unique customers served
    customers_count = 0
    if order_ids:
        customers_count = db.query(func.count(func.distinct(Order.user_id))).filter(Order.id.in_(order_ids)).scalar() or 0

    # 5. Earnings & Bank details
    bank_info = db.query(FarmerBankDetail).filter(FarmerBankDetail.farmer_id == farmer_id).first()
    verif = db.query(FarmerVerification).filter(FarmerVerification.farmer_id == farmer_id).first()

    return {
        "success": True,
        "farmer": {
            "id": farmer.id,
            "name": farmer.name,
            "village": farmer.village,
            "district": farmer.district,
            "mobile": farmer.mobile,
            "verification_status": verif.status if verif else "Pending"
        },
        "stats": {
            "total_sales_count": total_sales_count,
            "gross_revenue": round(float(gross_revenue), 2),
            "active_products_count": len(products),
            "pending_orders_count": pending_orders_count,
            "total_customers_served": customers_count,
            "bank_linked": bank_info is not None
        }
    }


# --- 2. MULTI-TENANT PRODUCT MANAGEMENT (CRUD) ---

@router.get("/products/{farmer_id}")
def get_farmer_products(farmer_id: int, db: Session = Depends(get_db)):
    products = db.query(Product).filter(Product.farmer_id == farmer_id).order_by(Product.id.desc()).all()
    result = []
    for p in products:
        gallery = db.query(ProductImage).filter(ProductImage.product_id == p.id).all()
        result.append({
            "id": p.id,
            "name": p.name,
            "category": p.category,
            "price": p.price,
            "discount_percent": p.discount_percent,
            "quantity": p.quantity,
            "unit": p.unit,
            "variants": p.variants,
            "description": p.description,
            "image": p.image,
            "images": [g.image_url for g in gallery],
            "is_organic": p.is_organic,
            "is_seasonal": p.is_seasonal,
            "approval_status": p.approval_status,
            "farmer_id": p.farmer_id,
            "created_at": p.created_at.strftime("%Y-%m-%d") if p.created_at else ""
        })
    return {"success": True, "count": len(result), "products": result}


@router.post("/products")
def create_farmer_product(payload: ProductCreatePayload, db: Session = Depends(get_db)):
    farmer = db.query(Farmer).filter(Farmer.id == payload.farmer_id).first()
    if not farmer:
        raise HTTPException(status_code=404, detail="Farmer store not found")

    new_prod = Product(
        name=payload.name,
        category=payload.category,
        price=payload.price,
        discount_percent=payload.discount_percent or 0.0,
        quantity=payload.quantity,
        unit=payload.unit or "kg",
        description=payload.description or "",
        variants=payload.variants or "500g, 1kg, 5kg",
        is_organic=payload.is_organic if payload.is_organic is not None else True,
        is_seasonal=payload.is_seasonal if payload.is_seasonal is not None else False,
        approval_status="Approved",  # Set to Approved or Pending
        farmer_id=payload.farmer_id,
        farmer_name=farmer.name,
        location=f"{farmer.village}, {farmer.district}".strip(", "),
        image=payload.image or (payload.images[0] if payload.images else "https://images.unsplash.com/photo-1540420773420-3366772f4999?w=400")
    )
    db.add(new_prod)
    db.commit()
    db.refresh(new_prod)

    # Save multiple image gallery
    if payload.images:
        for idx, img_url in enumerate(payload.images):
            gallery_item = ProductImage(
                product_id=new_prod.id,
                image_url=img_url,
                is_primary=(idx == 0)
            )
            db.add(gallery_item)

    # Save initial inventory
    inv = Inventory(
        product_id=new_prod.id,
        stock_quantity=payload.quantity,
        unit=payload.unit or "kg"
    )
    db.add(inv)
    db.commit()

    return {"success": True, "message": "Product created successfully", "product_id": new_prod.id}


@router.put("/products/{product_id}")
def update_farmer_product(product_id: int, payload: ProductUpdatePayload, db: Session = Depends(get_db)):
    product = db.query(Product).filter(Product.id == product_id).first()
    if not product:
        raise HTTPException(status_code=404, detail="Product not found")

    # Strict multi-tenant isolation check
    if product.farmer_id != payload.farmer_id:
        raise HTTPException(status_code=403, detail="Unauthorized. You can only manage your own products.")

    for field, val in payload.dict(exclude_unset=True).items():
        if field != "farmer_id" and val is not None:
            setattr(product, field, val)

    db.commit()
    return {"success": True, "message": "Product updated successfully"}


@router.delete("/products/{product_id}")
def delete_farmer_product(product_id: int, farmer_id: int, db: Session = Depends(get_db)):
    product = db.query(Product).filter(Product.id == product_id).first()
    if not product:
        raise HTTPException(status_code=404, detail="Product not found")

    if product.farmer_id != farmer_id:
        raise HTTPException(status_code=403, detail="Unauthorized. You can only manage your own products.")

    db.delete(product)
    db.commit()
    return {"success": True, "message": "Product deleted successfully"}


# --- 3. INVENTORY MANAGEMENT ---

@router.get("/inventory/{farmer_id}")
def get_farmer_inventory(farmer_id: int, db: Session = Depends(get_db)):
    products = db.query(Product).filter(Product.farmer_id == farmer_id).all()
    product_ids = [p.id for p in products]

    inventories = db.query(Inventory).filter(Inventory.product_id.in_(product_ids)).all() if product_ids else []
    return {"success": True, "inventory": inventories}


# --- 4. PROFILE & BANK DETAILS ---

@router.put("/profile/{farmer_id}")
def update_farmer_profile(farmer_id: int, payload: ProfileUpdatePayload, db: Session = Depends(get_db)):
    farmer = db.query(Farmer).filter(Farmer.id == farmer_id).first()
    if not farmer:
        raise HTTPException(status_code=404, detail="Farmer store not found")

    if payload.name:
        farmer.name = payload.name
    if payload.village:
        farmer.village = payload.village
    if payload.district:
        farmer.district = payload.district
    if payload.mobile:
        farmer.mobile = payload.mobile

    db.commit()
    return {"success": True, "message": "Farmer store profile updated"}


@router.get("/bank/{farmer_id}")
def get_farmer_bank_detail(farmer_id: int, db: Session = Depends(get_db)):
    bank = db.query(FarmerBankDetail).filter(FarmerBankDetail.farmer_id == farmer_id).first()
    return {"success": True, "bank_detail": bank}


@router.post("/bank/{farmer_id}")
def save_farmer_bank_detail(farmer_id: int, payload: BankDetailPayload, db: Session = Depends(get_db)):
    bank = db.query(FarmerBankDetail).filter(FarmerBankDetail.farmer_id == farmer_id).first()
    if not bank:
        bank = FarmerBankDetail(farmer_id=farmer_id, account_holder_name="", bank_name="", account_number="", ifsc_code="")
        db.add(bank)

    bank.account_holder_name = payload.account_holder_name
    bank.bank_name = payload.bank_name
    bank.account_number = payload.account_number
    bank.ifsc_code = payload.ifsc_code
    bank.upi_id = payload.upi_id or ""
    bank.is_verified = True
    db.commit()

    return {"success": True, "message": "Bank account saved"}


# --- 5. EARNINGS & WITHDRAWAL REQUESTS ---

@router.get("/earnings/{farmer_id}")
def get_farmer_earnings(farmer_id: int, db: Session = Depends(get_db)):
    earnings = db.query(FarmerEarning).filter(FarmerEarning.farmer_id == farmer_id).all()
    withdrawals = db.query(WithdrawalRequest).filter(WithdrawalRequest.farmer_id == farmer_id).all()
    total_earned = sum(e.net_earning for e in earnings)
    total_withdrawn = sum(w.amount for w in withdrawals if w.status == "Paid")

    return {
        "success": True,
        "total_earned": round(total_earned, 2),
        "total_withdrawn": round(total_withdrawn, 2),
        "available_balance": round(total_earned - total_withdrawn, 2),
        "earnings_history": earnings,
        "withdrawal_requests": withdrawals
    }


@router.post("/withdraw/{farmer_id}")
def request_farmer_withdrawal(farmer_id: int, payload: WithdrawalPayload, db: Session = Depends(get_db)):
    if payload.amount <= 0:
        raise HTTPException(status_code=400, detail="Invalid withdrawal amount")

    req = WithdrawalRequest(
        farmer_id=farmer_id,
        amount=payload.amount,
        status="Requested"
    )
    db.add(req)
    db.commit()
    db.refresh(req)

    return {"success": True, "message": "Withdrawal request submitted", "request_id": req.id}


# --- 6. ORDERS, REVIEWS & CUSTOMERS ---

@router.get("/orders/{farmer_id}")
def get_farmer_sales_orders(farmer_id: int, db: Session = Depends(get_db)):
    products = db.query(Product).filter(Product.farmer_id == farmer_id).all()
    product_ids = [p.id for p in products]

    if not product_ids:
        return {"success": True, "orders": []}

    order_items = db.query(OrderItem).filter(OrderItem.product_id.in_(product_ids)).all()
    order_ids = list(set(item.order_id for item in order_items))
    orders = db.query(Order).filter(Order.id.in_(order_ids)).order_by(Order.created_at.desc()).all() if order_ids else []

    return {"success": True, "orders": orders, "items": order_items}


@router.get("/reviews/{farmer_id}")
def get_farmer_product_reviews(farmer_id: int, db: Session = Depends(get_db)):
    products = db.query(Product).filter(Product.farmer_id == farmer_id).all()
    product_ids = [p.id for p in products]

    reviews = db.query(Review).filter(Review.product_id.in_(product_ids)).all() if product_ids else []
    return {"success": True, "reviews": reviews}
