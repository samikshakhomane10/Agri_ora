from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.orm import Session

from app.database.database import get_db
from app.models.cart import Cart


router = APIRouter(
    prefix="/cart",
    tags=["Cart"]
)


# Add Product To Cart
@router.post("/")
def add_to_cart(
    user_id: int,
    product_id: int,
    quantity: int = 1,
    db: Session = Depends(get_db)
):

    cart_item = Cart(
        user_id=user_id,
        product_id=product_id,
        quantity=quantity
    )

    db.add(cart_item)
    db.commit()
    db.refresh(cart_item)

    return {
        "message": "Product added to cart",
        "cart": cart_item
    }



# Get User Cart
@router.get("/{user_id}")
def get_user_cart(
    user_id: int,
    db: Session = Depends(get_db)
):

    cart = db.query(Cart).filter(
        Cart.user_id == user_id
    ).all()

    return cart



# Update Quantity
@router.put("/{cart_id}")
def update_quantity(
    cart_id: int,
    quantity: int,
    db: Session = Depends(get_db)
):

    item = db.query(Cart).filter(
        Cart.id == cart_id
    ).first()

    if not item:
        raise HTTPException(
            status_code=404,
            detail="Cart item not found"
        )

    item.quantity = quantity
    db.commit()
    db.refresh(item)

    return item



# Remove From Cart
@router.delete("/{cart_id}")
def remove_cart_item(
    cart_id: int,
    db: Session = Depends(get_db)
):

    item = db.query(Cart).filter(
        Cart.id == cart_id
    ).first()

    if not item:
        raise HTTPException(
            status_code=404,
            detail="Cart item not found"
        )

    db.delete(item)
    db.commit()

    return {
        "message": "Item removed from cart"
    }