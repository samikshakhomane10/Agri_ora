from fastapi import APIRouter, Depends, HTTPException, status
from pydantic import BaseModel
from sqlalchemy.orm import Session

from app.database.database import get_db
from app.models.wishlist import Wishlist
from app.models.product import Product

router = APIRouter(
    prefix="/wishlist",
    tags=["Wishlist"]
)


class WishlistToggleRequest(BaseModel):
    user_id: int
    product_id: int


@router.get("/{user_id}")
def get_user_wishlist(user_id: int, db: Session = Depends(get_db)):
    items = db.query(Wishlist).filter(Wishlist.user_id == user_id).all()
    product_ids = [item.product_id for item in items]

    products = []
    if product_ids:
        products = db.query(Product).filter(Product.id.in_(product_ids)).all()

    return {
        "user_id": user_id,
        "count": len(items),
        "product_ids": product_ids,
        "products": products
    }


@router.post("/toggle")
def toggle_wishlist_item(payload: WishlistToggleRequest, db: Session = Depends(get_db)):
    existing = db.query(Wishlist).filter(
        Wishlist.user_id == payload.user_id,
        Wishlist.product_id == payload.product_id
    ).first()

    if existing:
        db.delete(existing)
        db.commit()
        is_in_wishlist = False
        message = "Removed from wishlist"
    else:
        new_item = Wishlist(user_id=payload.user_id, product_id=payload.product_id)
        db.add(new_item)
        db.commit()
        is_in_wishlist = True
        message = "Added to wishlist"

    count = db.query(Wishlist).filter(Wishlist.user_id == payload.user_id).count()

    return {
        "success": True,
        "message": message,
        "in_wishlist": is_in_wishlist,
        "count": count
    }
