import re
from typing import Optional, List
from fastapi import APIRouter, Depends, HTTPException, status, Query
from fastapi.responses import JSONResponse
from pydantic import BaseModel
from sqlalchemy.orm import Session
from sqlalchemy import or_, desc, asc

from app.database.database import get_db
from app.models.user import User
from app.models.product import Product
from app.models.order import Order, OrderItem
from app.models.delivery import Delivery
from app.models.recently_viewed import RecentlyViewed
from app.models.support import SupportTicket
from app.schemas.user import CustomerRegisterRequest
from app.services.auth_service import hash_password, create_access_token, create_refresh_token

router = APIRouter(
    prefix="/api/customer",
    tags=["Customer"]
)

# Email regex validation pattern
EMAIL_REGEX = re.compile(r"^[^\s@]+@[^\s@]+\.[^\s@]+$")


# --- SCHEMAS ---

class CustomerProfileUpdatePayload(BaseModel):
    full_name: Optional[str] = None
    phone: Optional[str] = None


class RecentlyViewedPayload(BaseModel):
    user_id: int
    product_id: int


class TicketPayload(BaseModel):
    user_id: int
    subject: str
    message: str
    category: Optional[str] = "General"
    priority: Optional[str] = "Normal"


# --- 1. REGISTRATION ---

@router.post("/register")
def register_customer(payload: CustomerRegisterRequest, db: Session = Depends(get_db)):
    full_name = (payload.name or payload.full_name or "").strip()
    email = payload.email.strip().lower()
    phone = payload.phone.strip()
    password = payload.password.strip()

    if not full_name:
        return JSONResponse(status_code=400, content={"success": False, "message": "Full Name is required."})

    if not email:
        return JSONResponse(status_code=400, content={"success": False, "message": "Email is required."})

    if not phone:
        return JSONResponse(status_code=400, content={"success": False, "message": "Phone number is required."})

    if not password:
        return JSONResponse(status_code=400, content={"success": False, "message": "Password is required."})

    if not EMAIL_REGEX.match(email):
        return JSONResponse(status_code=400, content={"success": False, "message": "Invalid email address format."})

    clean_phone = re.sub(r"\D", "", phone)
    if len(clean_phone) < 10:
        return JSONResponse(status_code=400, content={"success": False, "message": "Please enter a valid phone number with at least 10 digits."})

    if len(password) < 8:
        return JSONResponse(status_code=400, content={"success": False, "message": "Password must be at least 8 characters long."})

    existing_user_email = db.query(User).filter(User.email.ilike(email)).first()
    if existing_user_email:
        return JSONResponse(status_code=400, content={"success": False, "message": "Email already exists."})

    existing_user_phone = db.query(User).filter(User.phone == phone).first()
    if not existing_user_phone and clean_phone:
        existing_user_phone = db.query(User).filter(User.phone == clean_phone).first()

    if existing_user_phone:
        return JSONResponse(status_code=400, content={"success": False, "message": "Phone number already exists."})

    try:
        new_customer = User(
            full_name=full_name,
            email=email,
            phone=phone,
            password=hash_password(password),
            role="customer"
        )
        db.add(new_customer)
        db.commit()
        db.refresh(new_customer)

        token_data = {"user_id": new_customer.id, "email": new_customer.email, "role": new_customer.role}
        access_token = create_access_token(token_data)
        refresh_token = create_refresh_token({"user_id": new_customer.id})

        return JSONResponse(
            status_code=201,
            content={
                "success": True,
                "message": "Registration successful.",
                "user_id": new_customer.id,
                "access_token": access_token,
                "refresh_token": refresh_token,
                "token_type": "bearer"
            }
        )
    except Exception as e:
        db.rollback()
        return JSONResponse(status_code=500, content={"success": False, "message": f"Server error: {str(e)}"})


# --- 2. BROWSE PRODUCTS WITH SEARCH & ADVANCED FILTERS ---

@router.get("/products")
def browse_products(
    q: Optional[str] = Query(None, description="Search query"),
    category: Optional[str] = Query(None, description="Category filter"),
    min_price: Optional[float] = Query(None, description="Min price"),
    max_price: Optional[float] = Query(None, description="Max price"),
    is_organic: Optional[bool] = Query(None, description="Organic filter"),
    is_seasonal: Optional[bool] = Query(None, description="Seasonal filter"),
    sort_by: Optional[str] = Query("newest", description="price_asc, price_desc, newest"),
    limit: int = Query(20, ge=1, le=100),
    skip: int = Query(0, ge=0),
    db: Session = Depends(get_db)
):
    query = db.query(Product).filter(Product.approval_status != "Rejected")

    # Search filter
    if q and q.strip():
        search_term = f"%{q.strip()}%"
        query = query.filter(
            or_(
                Product.name.ilike(search_term),
                Product.category.ilike(search_term),
                Product.farmer_name.ilike(search_term),
                Product.location.ilike(search_term)
            )
        )

    # Category filter
    if category and category.strip():
        query = query.filter(Product.category.ilike(category.strip()))

    # Price range filters
    if min_price is not None:
        query = query.filter(Product.price >= min_price)
    if max_price is not None:
        query = query.filter(Product.price <= max_price)

    # Badges filters
    if is_organic is not None:
        query = query.filter(Product.is_organic == is_organic)
    if is_seasonal is not None:
        query = query.filter(Product.is_seasonal == is_seasonal)

    # Sorting
    if sort_by == "price_asc":
        query = query.order_by(asc(Product.price))
    elif sort_by == "price_desc":
        query = query.order_by(desc(Product.price))
    else:
        query = query.order_by(desc(Product.id))

    total_count = query.count()
    products = query.offset(skip).limit(limit).all()

    return {
        "success": True,
        "total_count": total_count,
        "limit": limit,
        "skip": skip,
        "products": products
    }


# --- 3. CUSTOMER PROFILE ---

@router.get("/profile/{user_id}")
def get_customer_profile(user_id: int, db: Session = Depends(get_db)):
    user = db.query(User).filter(User.id == user_id).first()
    if not user:
        raise HTTPException(status_code=404, detail="Customer not found")

    return {
        "id": user.id,
        "full_name": user.full_name,
        "email": user.email,
        "phone": user.phone or "",
        "role": user.role
    }


@router.put("/profile/{user_id}")
def update_customer_profile(user_id: int, payload: CustomerProfileUpdatePayload, db: Session = Depends(get_db)):
    user = db.query(User).filter(User.id == user_id).first()
    if not user:
        raise HTTPException(status_code=404, detail="Customer not found")

    if payload.full_name:
        user.full_name = payload.full_name.strip()
    if payload.phone:
        user.phone = payload.phone.strip()

    db.commit()
    return {"success": True, "message": "Profile updated successfully"}


# --- 4. RECENTLY VIEWED & RECOMMENDED PRODUCTS ---

@router.post("/recently-viewed")
def record_recently_viewed(payload: RecentlyViewedPayload, db: Session = Depends(get_db)):
    existing = db.query(RecentlyViewed).filter(
        RecentlyViewed.user_id == payload.user_id,
        RecentlyViewed.product_id == payload.product_id
    ).first()

    if existing:
        existing.viewed_at = datetime.utcnow()
    else:
        item = RecentlyViewed(user_id=payload.user_id, product_id=payload.product_id)
        db.add(item)

    db.commit()
    return {"success": True}


@router.get("/recently-viewed/{user_id}")
def get_recently_viewed(user_id: int, db: Session = Depends(get_db)):
    views = db.query(RecentlyViewed).filter(RecentlyViewed.user_id == user_id).order_by(RecentlyViewed.viewed_at.desc()).limit(10).all()
    p_ids = [v.product_id for v in views]
    products = db.query(Product).filter(Product.id.in_(p_ids)).all() if p_ids else []
    return {"success": True, "products": products}


@router.get("/recommendations/{user_id}")
def get_recommended_products(user_id: int, db: Session = Depends(get_db)):
    # Returns featured & seasonal produce as recommendations
    products = db.query(Product).filter(or_(Product.is_organic == True, Product.is_seasonal == True)).order_by(desc(Product.id)).limit(8).all()
    return {"success": True, "recommendations": products}


# --- 5. ORDER TRACKING ---

@router.get("/orders/{order_id}/track")
def track_order_status(order_id: int, db: Session = Depends(get_db)):
    order = db.query(Order).filter(Order.id == order_id).first()
    if not order:
        raise HTTPException(status_code=404, detail="Order not found")

    items = db.query(OrderItem).filter(OrderItem.order_id == order_id).all()
    delivery = db.query(Delivery).filter(Delivery.order_id == order_id).first()

    timeline = [
        {"step": "Confirmed", "title": "Order Placed & Confirmed", "completed": True},
        {"step": "Packed", "title": "Harvested & Packed at Farm", "completed": order.status in ["Packed", "Out for Delivery", "Delivered"]},
        {"step": "Out for Delivery", "title": "In Transit with Direct Express Courier", "completed": order.status in ["Out for Delivery", "Delivered"]},
        {"step": "Delivered", "title": "Delivered to Doorstep", "completed": order.status == "Delivered"}
    ]

    return {
        "success": True,
        "order_id": order.id,
        "status": order.status,
        "total_amount": order.total_amount,
        "shipping_address": order.shipping_address,
        "courier": delivery.courier_partner if delivery else "AgriOra Direct Farm Express",
        "tracking_number": delivery.tracking_number if delivery else f"AGRI-{order.id}-2026",
        "timeline": timeline,
        "items": items
    }


# --- 6. SUPPORT TICKETS ---

@router.post("/tickets")
def create_support_ticket(payload: TicketPayload, db: Session = Depends(get_db)):
    ticket = SupportTicket(
        user_id=payload.user_id,
        subject=payload.subject,
        message=payload.message,
        category=payload.category or "General",
        priority=payload.priority or "Normal"
    )
    db.add(ticket)
    db.commit()
    db.refresh(ticket)
    return {"success": True, "message": "Support ticket created", "ticket_id": ticket.id}


@router.get("/tickets/{user_id}")
def get_customer_tickets(user_id: int, db: Session = Depends(get_db)):
    tickets = db.query(SupportTicket).filter(SupportTicket.user_id == user_id).order_by(desc(SupportTicket.created_at)).all()
    return {"success": True, "tickets": tickets}
