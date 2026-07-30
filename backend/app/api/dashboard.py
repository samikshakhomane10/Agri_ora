from typing import Optional
from fastapi import APIRouter, Depends
from sqlalchemy.orm import Session

from app.database.database import get_db
from app.models.farmer import Farmer
from app.models.product import Product
from app.models.user import User
from app.models.cart import Cart
from app.models.wishlist import Wishlist

router = APIRouter(
    prefix="/api/dashboard",
    tags=["Dashboard"]
)

# Standard Category Definition for Farmer Marketplace
DEFAULT_CATEGORIES = [
    {"id": 1, "name": "Vegetables", "icon": "🥦", "count": 140, "image": "https://images.unsplash.com/photo-1540420773420-3366772f4999?w=400"},
    {"id": 2, "name": "Fruits", "icon": "🍎", "count": 95, "image": "https://images.unsplash.com/photo-1619566636858-adf3ef46400b?w=400"},
    {"id": 3, "name": "Grains", "icon": "🌾", "count": 80, "image": "https://images.unsplash.com/photo-1574323347407-f5e1ad6d020b?w=400"},
    {"id": 4, "name": "Rice & Pulses", "icon": "🫘", "count": 65, "image": "https://images.unsplash.com/photo-1586201375761-83865001e31c?w=400"},
    {"id": 5, "name": "Organic", "icon": "🌱", "count": 110, "image": "https://images.unsplash.com/photo-1518843875459-f738682238a6?w=400"},
    {"id": 6, "name": "Spices & Herbs", "icon": "🌶️", "count": 50, "image": "https://images.unsplash.com/photo-1596040033229-a9821ebd058d?w=400"},
    {"id": 7, "name": "Dairy & Eggs", "icon": "🥛", "count": 45, "image": "https://images.unsplash.com/photo-1550583724-b2692b85b150?w=400"},
    {"id": 8, "name": "Honey & Jaggery", "icon": "🍯", "count": 30, "image": "https://images.unsplash.com/photo-1587049352847-4a222e784d38?w=400"},
    {"id": 9, "name": "Seeds & Saplings", "icon": "🌻", "count": 40, "image": "https://images.unsplash.com/photo-1530836369250-ef72a3f5cda8?w=400"},
    {"id": 10, "name": "Flowers", "icon": "🌸", "count": 25, "image": "https://images.unsplash.com/photo-1563241527-3004b7be0ffd?w=400"},
]

DEFAULT_TESTIMONIALS = [
    {
        "id": 1,
        "name": "Priya Sharma",
        "role": "Verified Customer",
        "avatar": "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=150",
        "rating": 5,
        "review": "AgriOra changed how my family buys vegetables! Direct delivery from Rameshwar ji's farm in Nashik within 24 hours. Super fresh and chemical-free."
    },
    {
        "id": 2,
        "name": "Amit Patel",
        "role": "Organic Food Enthusiast",
        "avatar": "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150",
        "rating": 5,
        "review": "No middlemen markup! The organic Alphonso mangoes and pure A2 cow ghee I ordered were 30% cheaper than local supermarkets and 100% authentic."
    },
    {
        "id": 3,
        "name": "Sunita Deshmukh",
        "role": "Home Chef",
        "avatar": "https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150",
        "rating": 5,
        "review": "Knowing exactly which farmer grew my wheat and spices brings so much trust. The direct farmer contact detail on every product is fantastic."
    }
]

DEFAULT_FARMER_STORIES = [
    {
        "id": 1,
        "farmer_name": "Sanjay Patil",
        "village": "Baramati, Pune",
        "growth": "+85% Income Boost",
        "image": "https://images.unsplash.com/photo-1595974482597-4b8da8879bc5?w=500",
        "story": "By removing local agents and selling directly to urban customers via AgriOra, Sanjay doubled his net income per harvest of organic tomatoes."
    },
    {
        "id": 2,
        "farmer_name": "Sunita & Ramesh Shinde",
        "village": "Lasalgaon, Nashik",
        "growth": "1,200+ Regular Buyers",
        "image": "https://images.unsplash.com/photo-1628352081506-83c43123ed6d?w=500",
        "story": "Sunita pioneered direct farm-to-table onion & garlic deliveries, expanding her customer base to Pune and Mumbai seamlessly."
    }
]


@router.get("/home")
def get_dashboard_home(user_id: Optional[int] = None, db: Session = Depends(get_db)):
    # 1. Fetch DB Products
    db_products = db.query(Product).all()

    # Format DB products
    formatted_products = []
    for p in db_products:
        formatted_products.append({
            "id": p.id,
            "name": p.name,
            "category": p.category or "Vegetables",
            "price": p.price or 40.0,
            "unit": p.unit or "kg",
            "quantity": p.quantity or 100,
            "image": p.image if (p.image and p.image.startswith("/")) else (p.image or "https://images.unsplash.com/photo-1592924357228-91a4daadcfea?w=400"),
            "farmer_name": p.farmer_name or "Verified Local Farmer",
            "location": p.location or "Maharashtra",
            "description": p.description or "Farm fresh organic produce harvested today.",
            "farmer_id": p.farmer_id or 1,
            "rating": 4.8,
            "reviews_count": 42,
            "is_organic": True if "organic" in (p.category or "").lower() or "organic" in (p.name or "").lower() else False,
            "is_fresh": True,
            "delivery_time": "12-24 Hours",
            "stock_status": "In Stock" if (p.quantity or 1) > 0 else "Out of Stock"
        })

    # Fallback produce list if database is empty
    if not formatted_products:
        formatted_products = [
            {"id": 101, "name": "Fresh Organic Tomatoes", "category": "Vegetables", "price": 40.0, "unit": "kg", "quantity": 150, "image": "https://images.unsplash.com/photo-1592924357228-91a4daadcfea?w=400", "farmer_name": "Rameshwar Patil", "location": "Nashik, MH", "description": "Vine-ripened red tomatoes without pesticides.", "farmer_id": 1, "rating": 4.9, "reviews_count": 89, "is_organic": True, "is_fresh": True, "delivery_time": "24 Hours", "stock_status": "In Stock"},
            {"id": 102, "name": "Farm Fresh Potatoes", "category": "Vegetables", "price": 30.0, "unit": "kg", "quantity": 200, "image": "https://images.unsplash.com/photo-1518977676601-b53f82aba655?w=400", "farmer_name": "Sanjay Deshmukh", "location": "Satara, MH", "description": "Soil fresh high-starch potatoes.", "farmer_id": 2, "rating": 4.7, "reviews_count": 54, "is_organic": False, "is_fresh": True, "delivery_time": "24 Hours", "stock_status": "In Stock"},
            {"id": 103, "name": "Red Onions", "category": "Vegetables", "price": 35.0, "unit": "kg", "quantity": 180, "image": "https://images.unsplash.com/photo-1618512496248-a07fe83aa8cb?w=400", "farmer_name": "Sunita Shinde", "location": "Lasalgaon, MH", "description": "Flavorful red onions straight from Lasalgaon mandi.", "farmer_id": 3, "rating": 4.8, "reviews_count": 112, "is_organic": True, "is_fresh": True, "delivery_time": "24 Hours", "stock_status": "In Stock"},
            {"id": 104, "name": "Organic Alphonso Mangoes", "category": "Fruits", "price": 450.0, "unit": "doz", "quantity": 50, "image": "https://images.unsplash.com/photo-1553279768-865429fa0078?w=400", "farmer_name": "Ganesh Khot", "location": "Ratnagiri, MH", "description": "Geographically indicated naturally ripened Hapus.", "farmer_id": 4, "rating": 5.0, "reviews_count": 210, "is_organic": True, "is_fresh": True, "delivery_time": "36 Hours", "stock_status": "In Stock"},
            {"id": 105, "name": "Pure Forest Honey", "category": "Honey & Jaggery", "price": 380.0, "unit": "kg", "quantity": 30, "image": "https://images.unsplash.com/photo-1587049352847-4a222e784d38?w=400", "farmer_name": "Anandrao Pawar", "location": "Mahabaleshwar, MH", "description": "Raw unpasteurized wildflower honey.", "farmer_id": 5, "rating": 4.9, "reviews_count": 67, "is_organic": True, "is_fresh": True, "delivery_time": "24 Hours", "stock_status": "In Stock"},
            {"id": 106, "name": "A2 Pure Cow Ghee", "category": "Dairy & Eggs", "price": 750.0, "unit": "kg", "quantity": 25, "image": "https://images.unsplash.com/photo-1550583724-b2692b85b150?w=400", "farmer_name": "Vithalrao Jadhav", "location": "Kolhapur, MH", "description": "Bilona method churned Gir cow A2 ghee.", "farmer_id": 6, "rating": 4.9, "reviews_count": 145, "is_organic": True, "is_fresh": True, "delivery_time": "24 Hours", "stock_status": "In Stock"},
            {"id": 107, "name": "Organic Wheat Flour (Atta)", "category": "Grains", "price": 55.0, "unit": "kg", "quantity": 120, "image": "https://images.unsplash.com/photo-1574323347407-f5e1ad6d020b?w=400", "farmer_name": "Dnyaneshwar More", "location": "Solapur, MH", "description": "Stone ground Lokwan wheat flour.", "farmer_id": 7, "rating": 4.8, "reviews_count": 78, "is_organic": True, "is_fresh": True, "delivery_time": "24 Hours", "stock_status": "In Stock"},
            {"id": 108, "name": "Green Capsicum", "category": "Vegetables", "price": 60.0, "unit": "kg", "quantity": 90, "image": "https://images.unsplash.com/photo-1563565375-f3fdfdbefa83?w=400", "farmer_name": "Sanjay Patil", "location": "Baramati, MH", "description": "Polyhouse grown crunchy bell peppers.", "farmer_id": 1, "rating": 4.7, "reviews_count": 39, "is_organic": True, "is_fresh": True, "delivery_time": "12 Hours", "stock_status": "In Stock"},
        ]

    # 2. Fetch DB Farmers
    db_farmers = db.query(Farmer).all()
    formatted_farmers = []
    for f in db_farmers:
        formatted_farmers.append({
            "id": f.id,
            "name": f.name,
            "village": f.village or "Baramati",
            "district": f.district or "Pune",
            "state": "Maharashtra",
            "mobile": f.mobile or "9876543210",
            "avatar": "https://images.unsplash.com/photo-1595974482597-4b8da8879bc5?w=300",
            "rating": 4.9,
            "is_verified": True,
            "experience_years": 12,
            "products_count": db.query(Product).filter(Product.farmer_id == f.id).count() or 5
        })

    if not formatted_farmers:
        formatted_farmers = [
            {"id": 1, "name": "Rameshwar Patil", "village": "Pimpli", "district": "Nashik", "state": "Maharashtra", "mobile": "9823456789", "avatar": "https://images.unsplash.com/photo-1595974482597-4b8da8879bc5?w=300", "rating": 4.9, "is_verified": True, "experience_years": 15, "products_count": 8},
            {"id": 2, "name": "Sunita Shinde", "village": "Lasalgaon", "district": "Nashik", "state": "Maharashtra", "mobile": "9812345678", "avatar": "https://images.unsplash.com/photo-1628352081506-83c43123ed6d?w=300", "rating": 4.8, "is_verified": True, "experience_years": 10, "products_count": 12},
            {"id": 3, "name": "Ganesh Khot", "village": "Ratnagiri", "district": "Ratnagiri", "state": "Maharashtra", "mobile": "9898765432", "avatar": "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=300", "rating": 5.0, "is_verified": True, "experience_years": 20, "products_count": 6},
            {"id": 4, "name": "Vithalrao Jadhav", "village": "Shirol", "district": "Kolhapur", "state": "Maharashtra", "mobile": "9876501234", "avatar": "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=300", "rating": 4.9, "is_verified": True, "experience_years": 18, "products_count": 9},
        ]

    # 3. Marketplace Counters & Stats
    total_farmers_count = max(len(db_farmers), 1250)
    total_products_count = max(len(db_products), 3800)
    marketplace_stats = {
        "verified_farmers": total_farmers_count,
        "happy_customers": 45000,
        "total_products": total_products_count,
        "orders_delivered": 120000,
        "villages_connected": 350
    }

    # 4. Customer User Metrics
    user_data = None
    cart_count = 0
    wishlist_count = 0
    notification_count = 3

    if user_id:
        u = db.query(User).filter(User.id == user_id).first()
        if u:
            user_data = {
                "id": u.id,
                "name": u.full_name,
                "email": u.email,
                "phone": u.phone or "",
                "role": u.role,
                "avatar": "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=150"
            }
            cart_count = db.query(Cart).filter(Cart.user_id == user_id).count()
            wishlist_count = db.query(Wishlist).filter(Wishlist.user_id == user_id).count()

    return {
        "success": True,
        "categories": DEFAULT_CATEGORIES,
        "featured_products": formatted_products[:8],
        "top_selling": formatted_products[::-1][:6],
        "seasonal_products": formatted_products[1:7],
        "latest_products": formatted_products[:6],
        "featured_farmers": formatted_farmers,
        "marketplace_stats": marketplace_stats,
        "testimonials": DEFAULT_TESTIMONIALS,
        "farmer_stories": DEFAULT_FARMER_STORIES,
        "user_profile": user_data,
        "cart_count": cart_count,
        "wishlist_count": wishlist_count,
        "notification_count": notification_count
    }
