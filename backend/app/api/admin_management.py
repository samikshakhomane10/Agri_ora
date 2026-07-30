from typing import Optional, List
from fastapi import APIRouter, Depends, HTTPException, status
from pydantic import BaseModel
from sqlalchemy.orm import Session
from sqlalchemy import func
from datetime import datetime

from app.database.database import get_db
from app.models.user import User
from app.models.farmer import Farmer
from app.models.product import Product
from app.models.order import Order, OrderItem
from app.models.category import Category
from app.models.payment import Payment
from app.models.coupon import Coupon
from app.models.review import Review
from app.models.notification import Notification
from app.models.cms import Banner, FeaturedProduct, FeaturedFarmer
from app.models.farmer_finance import FarmerVerification
from app.services.auth_service import require_admin, get_current_user

router = APIRouter(
    prefix="/api/admin",
    tags=["Admin Management"],
    dependencies=[Depends(require_admin)]
)


# --- SCHEMAS ---

class RoleUpdateRequest(BaseModel):
    new_role: str  # admin, farmer, customer


class VerificationRequest(BaseModel):
    status: str  # Approved, Rejected, Pending
    notes: Optional[str] = ""


class CategoryRequest(BaseModel):
    name: str
    slug: str
    icon: Optional[str] = "🥦"
    image: Optional[str] = ""
    description: Optional[str] = ""
    is_featured: Optional[bool] = False


class CouponRequest(BaseModel):
    code: str
    discount_type: str = "PERCENTAGE"  # PERCENTAGE or FLAT
    discount_value: float
    min_order_value: Optional[float] = 0.0
    usage_limit: Optional[int] = 100


class BannerRequest(BaseModel):
    title: str
    subtitle: Optional[str] = ""
    image_url: str
    link_url: Optional[str] = ""
    position: Optional[str] = "HomeHero"


class FeaturedProductRequest(BaseModel):
    product_id: int
    priority: Optional[int] = 0
    tag: Optional[str] = "Featured"


class FeaturedFarmerRequest(BaseModel):
    farmer_id: int
    priority: Optional[int] = 0
    badge_title: Optional[str] = "Verified Producer"


class BroadcastNotificationRequest(BaseModel):
    title: str
    message: str


# --- 1. DASHBOARD STATISTICS & RECENT ACTIVITY ---

@router.get("/dashboard")
def get_admin_dashboard(db: Session = Depends(get_db)):
    total_users = db.query(User).count()
    total_farmers = db.query(Farmer).count()
    total_customers = db.query(User).filter(User.role == "customer").count()
    total_products = db.query(Product).count()
    pending_products = db.query(Product).filter(Product.quantity == 0).count()
    pending_verifications = db.query(FarmerVerification).filter(FarmerVerification.status == "Pending").count()
    total_orders = db.query(Order).count()

    # Revenue calculation from confirmed/delivered orders
    total_revenue = db.query(func.sum(Order.total_amount)).filter(Order.status != "Cancelled").scalar() or 0.0

    # Recent activity logs
    recent_orders = db.query(Order).order_by(Order.created_at.desc()).limit(5).all()
    recent_users = db.query(User).order_by(User.created_at.desc()).limit(5).all()

    activity = []
    for o in recent_orders:
        activity.append({
            "type": "ORDER",
            "title": f"Order #{o.id} placed for ₹{o.total_amount:.2f}",
            "status": o.status,
            "timestamp": o.created_at.strftime("%Y-%m-%d %H:%M") if o.created_at else ""
        })
    for u in recent_users:
        activity.append({
            "type": "USER_REGISTRATION",
            "title": f"New user registered: {u.full_name} ({u.role})",
            "status": "Active",
            "timestamp": u.created_at.strftime("%Y-%m-%d %H:%M") if u.created_at else ""
        })

    return {
        "success": True,
        "stats": {
            "total_users": total_users,
            "total_farmers": total_farmers,
            "total_customers": total_customers,
            "total_products": total_products,
            "pending_products": pending_products,
            "pending_farmer_verifications": pending_verifications,
            "total_orders": total_orders,
            "total_revenue": round(float(total_revenue), 2)
        },
        "recent_activity": activity
    }


# --- 2. USERS MANAGEMENT ---

@router.get("/users")
def get_all_users(db: Session = Depends(get_db)):
    users = db.query(User).order_by(User.id.desc()).all()
    return {"success": True, "count": len(users), "users": users}


@router.put("/users/{user_id}/role")
def update_user_role(user_id: int, payload: RoleUpdateRequest, db: Session = Depends(get_db)):
    if payload.new_role.lower() not in ["admin", "farmer", "customer"]:
        raise HTTPException(status_code=400, detail="Invalid role specified")

    user = db.query(User).filter(User.id == user_id).first()
    if not user:
        raise HTTPException(status_code=404, detail="User not found")

    user.role = payload.new_role.lower()
    db.commit()
    return {"success": True, "message": f"User role updated to {user.role}"}


@router.delete("/users/{user_id}")
def delete_user(user_id: int, db: Session = Depends(get_db)):
    user = db.query(User).filter(User.id == user_id).first()
    if not user:
        raise HTTPException(status_code=404, detail="User not found")

    db.delete(user)
    db.commit()
    return {"success": True, "message": "User deleted successfully"}


# --- 3. FARMER VERIFICATION ---

@router.get("/farmers/pending")
def get_pending_farmers(db: Session = Depends(get_db)):
    verifs = db.query(FarmerVerification).filter(FarmerVerification.status == "Pending").all()
    farmers = db.query(Farmer).all()
    return {"success": True, "verifications": verifs, "all_farmers": farmers}


@router.put("/farmers/{farmer_id}/verify")
def verify_farmer(farmer_id: int, payload: VerificationRequest, db: Session = Depends(get_db)):
    farmer = db.query(Farmer).filter(Farmer.id == farmer_id).first()
    if not farmer:
        raise HTTPException(status_code=404, detail="Farmer record not found")

    verif = db.query(FarmerVerification).filter(FarmerVerification.farmer_id == farmer_id).first()
    if not verif:
        verif = FarmerVerification(farmer_id=farmer_id)
        db.add(verif)

    verif.status = payload.status
    verif.notes = payload.notes or ""
    verif.reviewed_at = datetime.utcnow()
    db.commit()

    return {"success": True, "message": f"Farmer verification set to {payload.status}"}


# --- 4. PRODUCTS MANAGEMENT ---

@router.get("/products")
def get_admin_products(db: Session = Depends(get_db)):
    products = db.query(Product).order_by(Product.id.desc()).all()
    return {"success": True, "count": len(products), "products": products}


@router.delete("/products/{product_id}")
def delete_admin_product(product_id: int, db: Session = Depends(get_db)):
    p = db.query(Product).filter(Product.id == product_id).first()
    if not p:
        raise HTTPException(status_code=404, detail="Product not found")

    db.delete(p)
    db.commit()
    return {"success": True, "message": "Product deleted"}


# --- 5. CATEGORIES MANAGEMENT ---

@router.get("/categories")
def get_all_categories(db: Session = Depends(get_db)):
    categories = db.query(Category).order_by(Category.id.asc()).all()
    return {"success": True, "categories": categories}


@router.post("/categories")
def create_category(payload: CategoryRequest, db: Session = Depends(get_db)):
    cat = Category(
        name=payload.name,
        slug=payload.slug,
        icon=payload.icon or "🥦",
        image=payload.image or "",
        description=payload.description or "",
        is_featured=payload.is_featured or False
    )
    db.add(cat)
    db.commit()
    db.refresh(cat)
    return {"success": True, "message": "Category created", "category": cat}


@router.delete("/categories/{category_id}")
def delete_category(category_id: int, db: Session = Depends(get_db)):
    cat = db.query(Category).filter(Category.id == category_id).first()
    if not cat:
        raise HTTPException(status_code=404, detail="Category not found")
    db.delete(cat)
    db.commit()
    return {"success": True, "message": "Category deleted"}


# --- 6. ORDERS MANAGEMENT ---

@router.get("/orders")
def get_all_orders(db: Session = Depends(get_db)):
    orders = db.query(Order).order_by(Order.created_at.desc()).all()
    return {"success": True, "orders": orders}


@router.put("/orders/{order_id}/status")
def update_order_status(order_id: int, status_name: str, db: Session = Depends(get_db)):
    o = db.query(Order).filter(Order.id == order_id).first()
    if not o:
        raise HTTPException(status_code=404, detail="Order not found")
    o.status = status_name
    db.commit()
    return {"success": True, "message": f"Order #{order_id} status set to {status_name}"}


# --- 7. PAYMENTS MANAGEMENT ---

@router.get("/payments")
def get_all_payments(db: Session = Depends(get_db)):
    payments = db.query(Payment).order_by(Payment.created_at.desc()).all()
    return {"success": True, "payments": payments}


# --- 8. COUPONS MANAGEMENT ---

@router.get("/coupons")
def get_all_coupons(db: Session = Depends(get_db)):
    coupons = db.query(Coupon).order_by(Coupon.id.desc()).all()
    return {"success": True, "coupons": coupons}


@router.post("/coupons")
def create_coupon(payload: CouponRequest, db: Session = Depends(get_db)):
    c = Coupon(
        code=payload.code.upper(),
        discount_type=payload.discount_type,
        discount_value=payload.discount_value,
        min_order_value=payload.min_order_value or 0.0,
        usage_limit=payload.usage_limit or 100
    )
    db.add(c)
    db.commit()
    db.refresh(c)
    return {"success": True, "message": "Coupon created", "coupon": c}


@router.delete("/coupons/{coupon_id}")
def delete_coupon(coupon_id: int, db: Session = Depends(get_db)):
    c = db.query(Coupon).filter(Coupon.id == coupon_id).first()
    if not c:
        raise HTTPException(status_code=404, detail="Coupon not found")
    db.delete(c)
    db.commit()
    return {"success": True, "message": "Coupon deleted"}


# --- 9. REVIEWS MANAGEMENT ---

@router.get("/reviews")
def get_all_reviews(db: Session = Depends(get_db)):
    reviews = db.query(Review).order_by(Review.created_at.desc()).all()
    return {"success": True, "reviews": reviews}


@router.delete("/reviews/{review_id}")
def delete_review(review_id: int, db: Session = Depends(get_db)):
    r = db.query(Review).filter(Review.id == review_id).first()
    if not r:
        raise HTTPException(status_code=404, detail="Review not found")
    db.delete(r)
    db.commit()
    return {"success": True, "message": "Review deleted"}


# --- 10. BROADCAST NOTIFICATIONS ---

@router.post("/notifications/broadcast")
def broadcast_notification(payload: BroadcastNotificationRequest, db: Session = Depends(get_db)):
    all_users = db.query(User).all()
    count = 0
    for u in all_users:
        notif = Notification(user_id=u.id, title=payload.title, message=payload.message)
        db.add(notif)
        count += 1
    db.commit()
    return {"success": True, "message": f"Broadcast sent to {count} users"}


# --- 11. BANNERS CMS ---

@router.get("/banners")
def get_all_banners(db: Session = Depends(get_db)):
    banners = db.query(Banner).order_by(Banner.priority.asc()).all()
    return {"success": True, "banners": banners}


@router.post("/banners")
def create_banner(payload: BannerRequest, db: Session = Depends(get_db)):
    b = Banner(
        title=payload.title,
        subtitle=payload.subtitle or "",
        image_url=payload.image_url,
        link_url=payload.link_url or "",
        position=payload.position or "HomeHero"
    )
    db.add(b)
    db.commit()
    db.refresh(b)
    return {"success": True, "message": "Banner created", "banner": b}


@router.delete("/banners/{banner_id}")
def delete_banner(banner_id: int, db: Session = Depends(get_db)):
    b = db.query(Banner).filter(Banner.id == banner_id).first()
    if not b:
        raise HTTPException(status_code=404, detail="Banner not found")
    db.delete(b)
    db.commit()
    return {"success": True, "message": "Banner deleted"}


# --- 12. FEATURED PRODUCTS & FARMERS CMS ---

@router.get("/featured-products")
def get_featured_products(db: Session = Depends(get_db)):
    fp = db.query(FeaturedProduct).all()
    return {"success": True, "featured_products": fp}


@router.post("/featured-products")
def add_featured_product(payload: FeaturedProductRequest, db: Session = Depends(get_db)):
    fp = FeaturedProduct(product_id=payload.product_id, priority=payload.priority or 0, tag=payload.tag or "Featured")
    db.add(fp)
    db.commit()
    db.refresh(fp)
    return {"success": True, "message": "Product set as featured", "featured_product": fp}


@router.get("/featured-farmers")
def get_featured_farmers(db: Session = Depends(get_db)):
    ff = db.query(FeaturedFarmer).all()
    return {"success": True, "featured_farmers": ff}


@router.post("/featured-farmers")
def add_featured_farmer(payload: FeaturedFarmerRequest, db: Session = Depends(get_db)):
    ff = FeaturedFarmer(farmer_id=payload.farmer_id, priority=payload.priority or 0, badge_title=payload.badge_title or "Verified Producer")
    db.add(ff)
    db.commit()
    db.refresh(ff)
    return {"success": True, "message": "Farmer set as featured", "featured_farmer": ff}
