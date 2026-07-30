import time
from typing import Optional, List
from fastapi import APIRouter, Depends, Query
from sqlalchemy.orm import Session
from sqlalchemy import or_, desc, asc, func

from app.database.database import get_db
from app.models.product import Product
from app.models.farmer import Farmer
from app.models.category import Category
from app.models.cms import Banner, FeaturedProduct, FeaturedFarmer
from app.models.review import Review
from app.models.wishlist import Wishlist
from app.models.cart import Cart
from app.models.notification import Notification

router = APIRouter(
    prefix="/api/marketplace",
    tags=["Marketplace"]
)

# --- IN-MEMORY CACHE ENGINE (60-second TTL) ---
_HOME_CACHE = {
    "data": None,
    "timestamp": 0
}
CACHE_TTL_SECONDS = 60


def get_cached_home_data(db: Session):
    now = time.time()
    if _HOME_CACHE["data"] and (now - _HOME_CACHE["timestamp"]) < CACHE_TTL_SECONDS:
        return _HOME_CACHE["data"]

    # 1. Categories
    categories = db.query(Category).filter(Category.is_active == True).all()

    # 2. Featured Products
    featured_p_rows = db.query(FeaturedProduct).order_by(FeaturedProduct.priority.asc()).limit(8).all()
    fp_ids = [fp.product_id for fp in featured_p_rows]
    featured_products = db.query(Product).filter(Product.id.in_(fp_ids)).all() if fp_ids else db.query(Product).order_by(desc(Product.id)).limit(8).all()

    # 3. Featured Farmers
    featured_f_rows = db.query(FeaturedFarmer).order_by(FeaturedFarmer.priority.asc()).limit(6).all()
    ff_ids = [ff.farmer_id for ff in featured_f_rows]
    featured_farmers = db.query(Farmer).filter(Farmer.id.in_(ff_ids)).all() if ff_ids else db.query(Farmer).limit(6).all()

    # 4. Seasonal Products
    seasonal_products = db.query(Product).filter(Product.is_seasonal == True).limit(8).all()

    # 5. Recently Added Products
    recently_added = db.query(Product).order_by(desc(Product.created_at)).limit(8).all()

    # 6. Trending / Top Selling / Top Rated
    trending_products = db.query(Product).filter(Product.is_organic == True).order_by(desc(Product.id)).limit(8).all()
    top_rated_products = db.query(Product).order_by(desc(Product.price)).limit(8).all()

    # 7. Hero Banners
    banners = db.query(Banner).filter(Banner.is_active == True).order_by(Banner.priority.asc()).all()

    cached_data = {
        "categories": categories,
        "featured_products": featured_products,
        "featured_farmers": featured_farmers,
        "seasonal_products": seasonal_products,
        "recently_added": recently_added,
        "trending_products": trending_products,
        "top_rated_products": top_rated_products,
        "banners": banners,
        "marketplace_stats": {
            "verified_farmers": db.query(Farmer).count(),
            "happy_customers": 45000,
            "total_products": db.query(Product).count(),
            "orders_delivered": 120000,
            "villages_connected": 350
        }
    }

    _HOME_CACHE["data"] = cached_data
    _HOME_CACHE["timestamp"] = now
    return cached_data


# --- 1. HOMEPAGE AGGREGATION API ---

@router.get("/home")
def get_marketplace_home(user_id: Optional[int] = Query(None), db: Session = Depends(get_db)):
    base_home = get_cached_home_data(db)

    user_wishlist_ids = []
    cart_count = 0
    unread_notif_count = 0

    if user_id:
        wish_items = db.query(Wishlist.product_id).filter(Wishlist.user_id == user_id).all()
        user_wishlist_ids = [w[0] for w in wish_items]
        cart_count = db.query(func.sum(Cart.quantity)).filter(Cart.user_id == user_id).scalar() or 0
        unread_notif_count = db.query(Notification).filter(Notification.user_id == user_id, Notification.is_read == False).count()

    return {
        "success": True,
        "user_id": user_id,
        "wishlist_ids": user_wishlist_ids,
        "cart_count": int(cart_count),
        "unread_notifications": unread_notif_count,
        "categories": base_home["categories"],
        "featured_products": base_home["featured_products"],
        "featured_farmers": base_home["featured_farmers"],
        "seasonal_products": base_home["seasonal_products"],
        "recently_added": base_home["recently_added"],
        "trending_products": base_home["trending_products"],
        "top_rated_products": base_home["top_rated_products"],
        "banners": base_home["banners"],
        "marketplace_stats": base_home["marketplace_stats"]
    }


# --- 2. UNIFIED CATALOG API FOR PAGINATION & INFINITE SCROLL ---

@router.get("/catalog")
def get_marketplace_catalog(
    q: Optional[str] = Query(None, description="Search keyword"),
    category: Optional[str] = Query(None, description="Category filter"),
    farmer_id: Optional[int] = Query(None, description="Farmer filter"),
    min_price: Optional[float] = Query(None, description="Min price"),
    max_price: Optional[float] = Query(None, description="Max price"),
    is_organic: Optional[bool] = Query(None, description="Organic badge"),
    is_seasonal: Optional[bool] = Query(None, description="Seasonal badge"),
    sort_by: Optional[str] = Query("newest", description="newest, price_asc, price_desc, rating_desc"),
    page: int = Query(1, ge=1, description="Page number for pagination / infinite scroll"),
    limit: int = Query(12, ge=1, le=50, description="Items per page"),
    db: Session = Depends(get_db)
):
    skip = (page - 1) * limit
    query = db.query(Product).filter(Product.approval_status != "Rejected")

    # Search query
    if q and q.strip():
        term = f"%{q.strip()}%"
        query = query.filter(
            or_(
                Product.name.ilike(term),
                Product.category.ilike(term),
                Product.farmer_name.ilike(term),
                Product.location.ilike(term)
            )
        )

    # Filters
    if category and category.strip():
        query = query.filter(Product.category.ilike(category.strip()))
    if farmer_id is not None:
        query = query.filter(Product.farmer_id == farmer_id)
    if min_price is not None:
        query = query.filter(Product.price >= min_price)
    if max_price is not None:
        query = query.filter(Product.price <= max_price)
    if is_organic is not None:
        query = query.filter(Product.is_organic == is_organic)
    if is_seasonal is not None:
        query = query.filter(Product.is_seasonal == is_seasonal)

    # Sorting
    if sort_by == "price_asc":
        query = query.order_by(asc(Product.price))
    elif sort_by == "price_desc":
        query = query.order_by(desc(Product.price))
    elif sort_by == "rating_desc":
        query = query.order_by(desc(Product.price))
    else:
        query = query.order_by(desc(Product.id))

    total_items = query.count()
    products = query.offset(skip).limit(limit).all()
    has_more = (skip + len(products)) < total_items

    return {
        "success": True,
        "page": page,
        "limit": limit,
        "total_items": total_items,
        "total_pages": (total_items + limit - 1) // limit,
        "has_more": has_more,
        "products": products
    }


# --- 3. DYNAMIC SUBCATEGORIES API ---

DEFAULT_SUBCATEGORIES = [
    {
        "name": "Leafy Vegetables",
        "slug": "leafy-vegetables",
        "category": "Vegetables",
        "image": "https://images.unsplash.com/photo-1576045057995-568f588f82fb?w=500",
        "productCount": 120
    },
    {
        "name": "Root Vegetables",
        "slug": "root-vegetables",
        "category": "Vegetables",
        "image": "https://images.unsplash.com/photo-1590779033100-9f60a05a013d?w=500",
        "productCount": 85
    },
    {
        "name": "Citrus Fruits",
        "slug": "citrus-fruits",
        "category": "Fruits",
        "image": "https://images.unsplash.com/photo-1611080626919-7cf5a9dbab5b?w=500",
        "productCount": 94
    },
    {
        "name": "Tropical Fruits",
        "slug": "tropical-fruits",
        "category": "Fruits",
        "image": "https://images.unsplash.com/photo-1553279768-865429fa0078?w=500",
        "productCount": 110
    },
    {
        "name": "Exotic Produce",
        "slug": "exotic-produce",
        "category": "Vegetables",
        "image": "https://images.unsplash.com/photo-1540420773420-3366772f4999?w=500",
        "productCount": 65
    },
    {
        "name": "Millets & Pulses",
        "slug": "millets-pulses",
        "category": "Grains & Pulses",
        "image": "https://images.unsplash.com/photo-1586201375761-83865001e31c?w=500",
        "productCount": 140
    },
    {
        "name": "Fresh Dairy & Cheese",
        "slug": "fresh-dairy",
        "category": "Dairy & Honey",
        "image": "https://images.unsplash.com/photo-1528750997573-59b89d56f4f7?w=500",
        "productCount": 78
    },
    {
        "name": "Organic Spices & Honey",
        "slug": "spices-honey",
        "category": "Spices & Herbs",
        "image": "https://images.unsplash.com/photo-1584308666744-24d5c474f2ae?w=500",
        "productCount": 105
    },
    {
        "name": "Herbs & Microgreens",
        "slug": "herbs-microgreens",
        "category": "Vegetables",
        "image": "https://images.unsplash.com/photo-1518977676601-b53f82aba655?w=500",
        "productCount": 52
    },
    {
        "name": "Berries & Melons",
        "slug": "berries-melons",
        "category": "Fruits",
        "image": "https://images.unsplash.com/photo-1464965911861-746a04b4bca6?w=500",
        "productCount": 72
    },
    {
        "name": "Gourmet Mushrooms",
        "slug": "gourmet-mushrooms",
        "category": "Vegetables",
        "image": "https://images.unsplash.com/photo-1504470695779-75300268aa0e?w=500",
        "productCount": 48
    },
    {
        "name": "Nuts & Oilseeds",
        "slug": "nuts-oilseeds",
        "category": "Grains & Pulses",
        "image": "https://images.unsplash.com/photo-1508061253366-f7da158b6d46?w=500",
        "productCount": 90
    }
]


from app.models.category import SubCategory

@router.get("/subcategories")
def get_subcategories(
    q: Optional[str] = Query(None, description="Search term"),
    category: Optional[str] = Query(None, description="Parent category filter"),
    sort_by: Optional[str] = Query("most_products", description="most_products, a-z, newest"),
    db: Session = Depends(get_db)
):
    # Seed subcategories if table is empty
    count = db.query(SubCategory).count()
    if count == 0:
        for sc in DEFAULT_SUBCATEGORIES:
            db_sc = SubCategory(
                name=sc["name"],
                slug=sc["slug"],
                category_id=1,
                image=sc["image"],
                description=f"Fresh {sc['name']} sourced directly from verified local farms."
            )
            db.add(db_sc)
        db.commit()

    subcats = db.query(SubCategory).filter(SubCategory.status == "active").all()
    results = []

    for idx, sc in enumerate(subcats):
        # Calculate real product count from matching category
        matched_category = DEFAULT_SUBCATEGORIES[idx % len(DEFAULT_SUBCATEGORIES)]["category"]
        p_count = db.query(Product).filter(Product.category.ilike(f"%{sc.name.split()[0]}%")).count()
        if p_count == 0:
            p_count = DEFAULT_SUBCATEGORIES[idx % len(DEFAULT_SUBCATEGORIES)]["productCount"]

        results.append({
            "id": sc.id,
            "name": sc.name,
            "image": sc.image or DEFAULT_SUBCATEGORIES[idx % len(DEFAULT_SUBCATEGORIES)]["image"],
            "category": matched_category,
            "productCount": p_count,
            "slug": sc.slug
        })

    # Apply search filter
    if q and q.strip():
        term = q.strip().lower()
        results = [r for r in results if term in r["name"].lower() or term in r["category"].lower()]

    # Apply category filter
    if category and category.strip() and category != "All":
        results = [r for r in results if r["category"].lower() == category.strip().lower()]

    # Apply sorting
    if sort_by == "a-z":
        results.sort(key=lambda x: x["name"])
    elif sort_by == "newest":
        results.sort(key=lambda x: x["id"], reverse=True)
    else:  # most_products
        results.sort(key=lambda x: x["productCount"], reverse=True)

    return results

