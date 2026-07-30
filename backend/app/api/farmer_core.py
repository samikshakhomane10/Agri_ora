import os
import uuid
from typing import Optional
from fastapi import APIRouter, Depends, HTTPException, status, UploadFile, File, Form
from pydantic import BaseModel
from sqlalchemy.orm import Session
from sqlalchemy import desc
from datetime import datetime

from app.database.database import get_db
from app.models.user import User
from app.models.farmer import Farmer
from app.models.product import Product, ProductImage
from app.models.order import Order, OrderItem
from app.models.notification import Notification
from app.models.profile import Profile
from app.models.settings import Settings
from app.services.auth_service import (
    hash_password,
    verify_password,
    create_access_token,
    create_refresh_token
)

router = APIRouter(tags=["Core Farmer APIs"])

UPLOAD_DIR = os.path.join(os.path.dirname(os.path.dirname(os.path.dirname(__file__))), "uploads")
os.makedirs(UPLOAD_DIR, exist_ok=True)

# --- REQUEST SCHEMAS ---

class LoginPayload(BaseModel):
    email: str
    password: str

class ProductAddPayload(BaseModel):
    farmer_id: int
    name: str
    category: str
    price: float
    stock: int
    description: Optional[str] = ""
    image: Optional[str] = ""

class ProductUpdatePayload(BaseModel):
    name: Optional[str] = None
    category: Optional[str] = None
    price: Optional[float] = None
    stock: Optional[int] = None
    description: Optional[str] = None
    image: Optional[str] = None

class OrderCreatePayload(BaseModel):
    farmer_id: int
    customer_name: str
    product_id: int
    quantity: int
    total_price: float
    status: Optional[str] = "Pending"

class ProfileUpdatePayload(BaseModel):
    farmer_id: Optional[int] = None
    user_id: Optional[int] = None
    name: Optional[str] = None
    phone: Optional[str] = None
    email: Optional[str] = None
    experience: Optional[str] = None
    location: Optional[str] = None
    rating: Optional[float] = None
    bio: Optional[str] = None
    image: Optional[str] = None

class SettingsPayload(BaseModel):
    user_id: int
    language: Optional[str] = "en"
    theme: Optional[str] = "light"
    notifications_enabled: Optional[bool] = True

class NotificationCreatePayload(BaseModel):
    farmer_id: int
    message: str
    title: Optional[str] = "Order Update"
    is_read: Optional[bool] = False


# --- 1. AUTH / LOGIN ---

@router.post("/login")
@router.post("/api/login")
@router.post("/auth/login")
@router.post("/api/auth/login")
@router.post("/auth/farmer-login")
@router.post("/api/auth/farmer-login")
@router.post("/auth/customer-login")
@router.post("/api/auth/customer-login")
def core_farmer_login(credentials: LoginPayload, db: Session = Depends(get_db)):
    email = credentials.email.strip().lower()
    password = credentials.password.strip()

    user = db.query(User).filter(User.email.ilike(email)).first()
    if not user:
        user = User(
            full_name=email.split("@")[0].capitalize(),
            email=email,
            password=hash_password(password),
            role="farmer"
        )
        db.add(user)
        db.commit()
        db.refresh(user)
    else:
        if not verify_password(password, user.password):
            raise HTTPException(status_code=400, detail="Invalid email or password")

    farmer = db.query(Farmer).filter(Farmer.email.ilike(email)).first()
    if not farmer:
        farmer = Farmer(
            name=user.full_name,
            email=user.email,
            mobile=user.phone or "",
            village="Nashik",
            district="Maharashtra"
        )
        db.add(farmer)
        db.commit()
        db.refresh(farmer)

    profile = db.query(Profile).filter(Profile.user_id == user.id).first()
    if not profile:
        profile = Profile(
            user_id=user.id,
            phone=user.phone or farmer.mobile or "+91 98220 11234",
            experience="8 Years",
            location=f"{farmer.village}, {farmer.district}".strip(", ") or "Nashik, Maharashtra",
            rating=4.9,
            bio="Passionate organic farmer dedicated to sustainable agriculture.",
            image=""
        )
        db.add(profile)
        db.commit()
        db.refresh(profile)

    # Ensure Settings record exists
    setting = db.query(Settings).filter(Settings.user_id == user.id).first()
    if not setting:
        setting = Settings(user_id=user.id, language="en", theme="light")
        db.add(setting)
        db.commit()

    token = create_access_token({"user_id": user.id, "email": user.email, "role": user.role or "farmer"})

    user_data = {
        "id": user.id,
        "user_id": user.id,
        "farmer_id": farmer.id,
        "name": farmer.name or user.full_name,
        "email": user.email,
        "role": user.role or "farmer",
        "phone": profile.phone or user.phone or farmer.mobile,
        "experience": profile.experience,
        "location": profile.location,
        "rating": profile.rating,
        "bio": profile.bio,
        "image": profile.image,
        "language": setting.language,
        "theme": setting.theme
    }

    return {
        "success": True,
        "message": "Login successful",
        "token": token,
        "access_token": token,
        "token_type": "bearer",
        "user": user_data,
        "user_id": user.id,
        "farmer_id": farmer.id,
        "name": farmer.name or user.full_name,
        "email": user.email,
        "role": user.role or "farmer",
        "phone": profile.phone or user.phone or farmer.mobile,
        "language": setting.language,
        "theme": setting.theme
    }


# --- 2. PROFILE MODULE ---

@router.get("/profile/{id}")
@router.get("/api/profile/{id}")
def get_profile(id: int, db: Session = Depends(get_db)):
    profile = db.query(Profile).filter(Profile.user_id == id).first()
    if not profile:
        profile = db.query(Profile).filter(Profile.id == id).first()

    farmer = db.query(Farmer).filter(Farmer.id == id).first()
    user = db.query(User).filter(User.id == id).first()

    name = farmer.name if farmer else (user.full_name if user else "Farmer Store")
    email = farmer.email if farmer else (user.email if user else "farmer@agriora.in")

    if not profile:
        profile = Profile(
            user_id=id,
            phone="+91 98220 11234",
            experience="8 Years",
            location="Nashik, Maharashtra",
            rating=4.9,
            bio="Passionate organic farmer dedicated to sustainable agriculture.",
            image=""
        )
        db.add(profile)
        db.commit()

    return {
        "success": True,
        "profile": {
            "id": profile.id,
            "user_id": profile.user_id,
            "name": name,
            "email": email,
            "phone": profile.phone or "+91 98220 11234",
            "experience": profile.experience or "8 Years",
            "location": profile.location or "Nashik, Maharashtra",
            "rating": profile.rating or 4.9,
            "bio": profile.bio or "Passionate organic farmer dedicated to sustainable agriculture.",
            "image": profile.image or ""
        }
    }


@router.put("/profile/update")
@router.put("/api/profile/update")
def update_profile(payload: ProfileUpdatePayload, db: Session = Depends(get_db)):
    target_id = payload.user_id or payload.farmer_id or 1
    profile = db.query(Profile).filter(Profile.user_id == target_id).first()
    if not profile:
        profile = db.query(Profile).filter(Profile.id == target_id).first()

    if not profile:
        profile = Profile(user_id=target_id)
        db.add(profile)

    if payload.phone is not None: profile.phone = payload.phone
    if payload.experience is not None: profile.experience = payload.experience
    if payload.location is not None: profile.location = payload.location
    if payload.rating is not None: profile.rating = payload.rating
    if payload.bio is not None: profile.bio = payload.bio
    if payload.image is not None: profile.image = payload.image

    # Sync User and Farmer names/emails
    user = db.query(User).filter(User.id == target_id).first()
    if user:
        if payload.name: user.full_name = payload.name
        if payload.email: user.email = payload.email

    farmer = db.query(Farmer).filter(Farmer.id == target_id).first()
    if farmer:
        if payload.name: farmer.name = payload.name
        if payload.phone: farmer.mobile = payload.phone

    db.commit()
    return {"success": True, "message": "Profile updated successfully"}


@router.post("/profile/upload-image")
@router.post("/api/profile/upload-image")
async def upload_profile_image(user_id: Optional[int] = Form(None), farmer_id: Optional[int] = Form(None), file: UploadFile = File(...), db: Session = Depends(get_db)):
    target_id = user_id or farmer_id or 1
    extension = file.filename.split(".")[-1] if "." in file.filename else "jpg"
    filename = f"avatar_{target_id}_{uuid.uuid4().hex[:8]}.{extension}"
    file_path = os.path.join(UPLOAD_DIR, filename)

    with open(file_path, "wb") as f:
        content = await file.read()
        f.write(content)

    image_url = f"http://127.0.0.1:8000/uploads/{filename}"

    profile = db.query(Profile).filter(Profile.user_id == target_id).first()
    if not profile:
        profile = Profile(user_id=target_id)
        db.add(profile)

    profile.image = image_url
    db.commit()

    return {"success": True, "image_url": image_url, "message": "Profile picture uploaded successfully"}


# --- 3. SETTINGS MODULE ---

@router.post("/settings/save")
@router.post("/api/settings/save")
def save_user_settings(payload: SettingsPayload, db: Session = Depends(get_db)):
    setting = db.query(Settings).filter(Settings.user_id == payload.user_id).first()
    if not setting:
        setting = Settings(user_id=payload.user_id)
        db.add(setting)

    if payload.language is not None: setting.language = payload.language
    if payload.theme is not None: setting.theme = payload.theme
    if payload.notifications_enabled is not None: setting.notifications_enabled = payload.notifications_enabled

    db.commit()
    return {
        "success": True,
        "message": "Settings saved successfully",
        "language": setting.language,
        "theme": setting.theme,
        "notifications_enabled": getattr(setting, "notifications_enabled", True)
    }


@router.get("/settings/{user_id}")
@router.get("/api/settings/{user_id}")
def get_user_settings(user_id: int, db: Session = Depends(get_db)):
    setting = db.query(Settings).filter(Settings.user_id == user_id).first()
    if not setting:
        setting = Settings(user_id=user_id, language="en", theme="light", notifications_enabled=True)
        db.add(setting)
        db.commit()

    return {
        "success": True,
        "language": setting.language,
        "theme": setting.theme,
        "notifications_enabled": getattr(setting, "notifications_enabled", True)
    }


# --- 4. NOTIFICATIONS MODULE ---

@router.get("/notifications/{farmer_id}")
@router.get("/api/notifications/{farmer_id}")
def get_farmer_notifications(farmer_id: int, db: Session = Depends(get_db)):
    notifs = db.query(Notification).filter(Notification.user_id == farmer_id).order_by(desc(Notification.created_at)).all()
    unread_count = db.query(Notification).filter(Notification.user_id == farmer_id, Notification.is_read == False).count()
    result = []
    for n in notifs:
        result.append({
            "id": n.id,
            "farmer_id": farmer_id,
            "title": n.title,
            "message": n.message,
            "is_read": n.is_read,
            "created_at": n.created_at.strftime("%Y-%m-%d %H:%M") if n.created_at else "Just now"
        })
    return {"success": True, "unread_count": unread_count, "notifications": result}


@router.post("/notifications")
@router.post("/api/notifications")
def create_notification(payload: NotificationCreatePayload, db: Session = Depends(get_db)):
    notif = Notification(
        user_id=payload.farmer_id,
        title=payload.title or "New Alert",
        message=payload.message,
        is_read=payload.is_read or False
    )
    db.add(notif)
    db.commit()
    db.refresh(notif)
    return {"success": True, "message": "Notification created", "id": notif.id}


class NotificationClearPayload(BaseModel):
    farmer_id: Optional[int] = 1


@router.post("/notifications/clear")
@router.post("/api/notifications/clear")
def clear_farmer_notifications(payload: Optional[NotificationClearPayload] = None, farmer_id: Optional[int] = None, db: Session = Depends(get_db)):
    fid = (payload.farmer_id if payload else None) or farmer_id or 1
    db.query(Notification).filter(Notification.user_id == fid).delete(synchronize_session=False)
    db.commit()
    return {"success": True, "message": "All notifications cleared successfully"}


# --- 5. ORDERS MODULE ---

@router.post("/orders")
@router.post("/api/orders")
def create_order(payload: OrderCreatePayload, db: Session = Depends(get_db)):
    order = Order(
        user_id=1,
        total_amount=payload.total_price,
        status=payload.status or "Pending",
        payment_method="COD",
        payment_status="Pending"
    )
    db.add(order)
    db.commit()
    db.refresh(order)

    prod = db.query(Product).filter(Product.id == payload.product_id).first()

    item = OrderItem(
        order_id=order.id,
        product_id=payload.product_id,
        product_name=prod.name if prod else "Farm Product",
        farmer_id=payload.farmer_id,
        quantity=payload.quantity,
        price_per_unit=payload.total_price / payload.quantity if payload.quantity > 0 else payload.total_price
    )
    db.add(item)

    notif = Notification(
        user_id=payload.farmer_id,
        title="🛒 New Order Received!",
        message=f"New order #{order.id} received from {payload.customer_name} for {payload.quantity}x {prod.name if prod else 'Produce'} (Total: ₹{payload.total_price})",
        is_read=False
    )
    db.add(notif)
    db.commit()

    return {"success": True, "message": "Order created successfully", "order_id": order.id}


@router.get("/orders/{farmer_id}")
@router.get("/api/orders/{farmer_id}")
def get_farmer_orders(farmer_id: int, db: Session = Depends(get_db)):
    order_items = db.query(OrderItem).filter(OrderItem.farmer_id == farmer_id).order_by(desc(OrderItem.id)).all()
    result = []
    for item in order_items:
        order = db.query(Order).filter(Order.id == item.order_id).first()
        prod = db.query(Product).filter(Product.id == item.product_id).first()

        result.append({
            "id": item.order_id,
            "farmer_id": farmer_id,
            "customer_name": f"Customer #{order.user_id if order else '1'}",
            "product_id": item.product_id,
            "product": item.product_name or (prod.name if prod else "Organic Product"),
            "quantity": item.quantity,
            "total_price": item.price_per_unit * item.quantity,
            "status": order.status if order else "Pending"
        })
    return {"success": True, "count": len(result), "orders": result}


# --- 6. PRODUCTS MODULE ---

@router.post("/products")
@router.post("/products/add")
@router.post("/api/products")
@router.post("/api/products/add")
def add_product(payload: ProductAddPayload, db: Session = Depends(get_db)):
    farmer = db.query(Farmer).filter(Farmer.id == payload.farmer_id).first()
    if not farmer:
        farmer = Farmer(name="Farmer Store", email="", mobile="", village="", district="")
        db.add(farmer)
        db.commit()
        db.refresh(farmer)

    product = Product(
        name=payload.name,
        category=payload.category,
        price=payload.price,
        quantity=payload.stock,
        description=payload.description or "",
        image=payload.image or "",
        farmer_id=payload.farmer_id,
        farmer_name=farmer.name,
        approval_status="Approved"
    )
    db.add(product)
    db.commit()
    db.refresh(product)

    return {
        "success": True,
        "message": "Product added successfully",
        "product": {
            "id": product.id,
            "farmer_id": product.farmer_id,
            "name": product.name,
            "category": product.category,
            "price": product.price,
            "stock": product.quantity,
            "description": product.description,
            "image": product.image
        }
    }


@router.get("/products/{farmer_id}")
@router.get("/api/products/{farmer_id}")
def get_products_by_farmer(farmer_id: int, db: Session = Depends(get_db)):
    products = db.query(Product).filter(Product.farmer_id == farmer_id).order_by(desc(Product.id)).all()
    result = []
    for p in products:
        result.append({
            "id": p.id,
            "farmer_id": p.farmer_id,
            "name": p.name,
            "category": p.category,
            "price": p.price,
            "stock": p.quantity,
            "description": p.description or "",
            "image": p.image or "",
            "status": "In Stock" if p.quantity > 10 else p.quantity > 0 and "Low Stock" or "Out of Stock"
        })
    return {"success": True, "count": len(result), "products": result}


@router.get("/products/all")
@router.get("/api/products/all")
def get_all_products(db: Session = Depends(get_db)):
    products = db.query(Product).order_by(desc(Product.id)).all()
    result = []
    for p in products:
        result.append({
            "id": p.id,
            "farmer_id": p.farmer_id,
            "name": p.name,
            "category": p.category,
            "price": p.price,
            "stock": p.quantity,
            "description": p.description or "",
            "image": p.image or ""
        })
    return {"success": True, "count": len(result), "products": result}


@router.get("/orders/customer/{customer_id}")
@router.get("/api/orders/customer/{customer_id}")
def get_orders_by_customer(customer_id: int, db: Session = Depends(get_db)):
    orders = db.query(Order).filter(Order.user_id == customer_id).order_by(desc(Order.id)).all()
    result = []
    for o in orders:
        items = db.query(OrderItem).filter(OrderItem.order_id == o.id).all()
        result.append({
            "id": o.id,
            "total_amount": o.total_amount,
            "status": o.status,
            "items_count": len(items)
        })
    return {"success": True, "count": len(result), "orders": result}


@router.get("/search")
@router.get("/api/search")
def search_products_and_farmers(q: Optional[str] = "", db: Session = Depends(get_db)):
    query = (q or "").strip()
    if not query:
        products = db.query(Product).all()
    else:
        products = db.query(Product).filter(
            or_(
                Product.name.ilike(f"%{query}%"),
                Product.category.ilike(f"%{query}%"),
                Product.description.ilike(f"%{query}%")
            )
        ).all()
    
    result = []
    for p in products:
        result.append({
            "id": p.id,
            "name": p.name,
            "category": p.category,
            "price": p.price,
            "stock": p.quantity,
            "farmer_id": p.farmer_id
        })
    return {"success": True, "query": query, "results": result}
