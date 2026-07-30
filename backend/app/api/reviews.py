from typing import Optional
from fastapi import APIRouter, Depends
from pydantic import BaseModel
from sqlalchemy.orm import Session

from app.database.database import get_db
from app.models.review import Review

router = APIRouter(
    prefix="/reviews",
    tags=["Reviews"]
)


class ReviewCreateRequest(BaseModel):
    user_id: int
    user_name: Optional[str] = "Verified Customer"
    product_id: int
    rating: int = 5
    comment: str


@router.post("/add")
def add_review(payload: ReviewCreateRequest, db: Session = Depends(get_db)):
    new_rev = Review(
        user_id=payload.user_id,
        user_name=payload.user_name,
        product_id=payload.product_id,
        rating=max(1, min(5, payload.rating)),
        comment=payload.comment
    )
    db.add(new_rev)
    db.commit()
    db.refresh(new_rev)

    return {"success": True, "message": "Review submitted successfully", "review": new_rev}


@router.get("/product/{product_id}")
def get_product_reviews(product_id: int, db: Session = Depends(get_db)):
    reviews = db.query(Review).filter(Review.product_id == product_id).order_by(Review.created_at.desc()).all()
    avg_rating = 5.0
    if reviews:
        avg_rating = round(sum(r.rating for r in reviews) / len(reviews), 1)

    return {
        "product_id": product_id,
        "count": len(reviews),
        "avg_rating": avg_rating,
        "reviews": reviews
    }
