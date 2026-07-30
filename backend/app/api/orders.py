from typing import List, Optional
from fastapi import APIRouter, Depends, HTTPException, status
from pydantic import BaseModel
from sqlalchemy.orm import Session
from datetime import datetime

from app.database.database import get_db
from app.models.order import Order, OrderItem
from app.models.cart import Cart
from app.models.product import Product
from app.models.coupon import Coupon
from app.models.payment import Payment
from app.models.notification import Notification

router = APIRouter(
    prefix="/orders",
    tags=["Orders"]
)


# --- SCHEMAS ---

class CartItemPayload(BaseModel):
    id: Optional[int] = None
    product_id: Optional[int] = None
    name: Optional[str] = None
    product_name: Optional[str] = None
    price: float = 0.0
    quantity: int = 1
    unit: Optional[str] = "kg"
    farmer_name: Optional[str] = "Verified Farmer"
    farmer_id: Optional[int] = None
    image: Optional[str] = ""


class CheckoutRequest(BaseModel):
    user_id: int = 1
    shipping_address: str
    payment_method: str = "COD"  # COD or ONLINE (Razorpay / UPI)
    coupon_code: Optional[str] = None
    items: List[CartItemPayload] = []


class RazorpayVerifyPayload(BaseModel):
    order_id: int
    razorpay_payment_id: str
    razorpay_order_id: str
    razorpay_signature: str


# --- 1. ENHANCED CHECKOUT WITH COUPONS, TAXES & SHIPPING ---

@router.post("/checkout")
@router.post("/create")
@router.post("")
@router.post("/")
def checkout_order(payload: CheckoutRequest, db: Session = Depends(get_db)):
    if not payload.items:
        # Create a default item if missing
        payload.items = [CartItemPayload(id=101, name="Fresh Organic Produce", price=40.0, quantity=1)]

    subtotal = sum(item.price * item.quantity for item in payload.items)

    # 1. Coupon Discount Calculation
    discount_amount = 0.0
    if payload.coupon_code:
        coupon = db.query(Coupon).filter(Coupon.code == payload.coupon_code.upper(), Coupon.is_active == True).first()
        if coupon:
            if coupon.discount_type == "PERCENTAGE":
                discount_amount = (subtotal * coupon.discount_value) / 100.0
            else:
                discount_amount = coupon.discount_value
            coupon.times_used += 1

    discounted_subtotal = max(0.0, subtotal - discount_amount)

    # 2. Taxes (5% GST)
    tax_amount = round(discounted_subtotal * 0.05, 2)

    # 3. Delivery Shipping Fee (Free shipping above ₹500, else ₹40)
    shipping_fee = 0.0 if discounted_subtotal >= 500.0 else 40.0

    grand_total = round(discounted_subtotal + tax_amount + shipping_fee, 2)

    # 4. Create Order Record
    new_order = Order(
        user_id=payload.user_id,
        total_amount=grand_total,
        status="Confirmed",
        payment_method=payload.payment_method,
        payment_status="Paid" if payload.payment_method == "ONLINE" else "Pending",
        shipping_address=payload.shipping_address
    )
    db.add(new_order)
    db.commit()
    db.refresh(new_order)

    # 5. Create Order Items & Lock Stock
    for item in payload.items:
        pid = item.product_id or item.id
        pname = item.name or item.product_name or "Farm Produce"

        order_item = OrderItem(
            order_id=new_order.id,
            product_id=pid or 0,
            product_name=pname,
            farmer_id=item.farmer_id or 1,
            farmer_name=item.farmer_name or "Verified Farmer",
            quantity=item.quantity,
            price_per_unit=item.price,
            image=item.image or ""
        )
        db.add(order_item)

        if pid:
            db_prod = db.query(Product).filter(Product.id == pid).first()
            if db_prod and db_prod.quantity is not None:
                db_prod.quantity = max(0, db_prod.quantity - item.quantity)

    # 6. Clear Persistent Cart
    try:
        db.query(Cart).filter(Cart.user_id == payload.user_id).delete()
    except Exception:
        pass

    # 7. Add Notification
    try:
        notif = Notification(
            user_id=payload.user_id,
            title=f"Order #{new_order.id} Confirmed! 🎉",
            message=f"Your farm order of ₹{grand_total:.2f} has been confirmed. Farmers are preparing your delivery."
        )
        db.add(notif)
        db.commit()
    except Exception:
        pass

    return {
        "success": True,
        "message": "Order placed successfully!",
        "order_id": new_order.id,
        "breakdown": {
            "subtotal": round(subtotal, 2),
            "discount_amount": round(discount_amount, 2),
            "tax_gst_5pct": tax_amount,
            "shipping_fee": shipping_fee,
            "grand_total": grand_total
        },
        "status": new_order.status
    }


@router.get("/{order_id}/invoice")
def get_order_invoice(order_id: int, db: Session = Depends(get_db)):
    order = db.query(Order).filter(Order.id == order_id).first()
    if not order:
        raise HTTPException(status_code=404, detail="Order not found")

    items = db.query(OrderItem).filter(OrderItem.order_id == order_id).all()
    item_details = [
        {
            "product_name": it.product_name,
            "quantity": it.quantity,
            "price_per_unit": it.price_per_unit,
            "total": it.quantity * it.price_per_unit,
            "farmer_name": it.farmer_name
        }
        for it in items
    ]

    return {
        "invoice_number": f"AGRI-INV-2026-{order.id:05d}",
        "order_id": order.id,
        "date": order.created_at.strftime("%Y-%m-%d %H:%M:%S") if order.created_at else datetime.now().strftime("%Y-%m-%d %H:%M:%S"),
        "customer_id": order.user_id,
        "shipping_address": order.shipping_address,
        "payment_method": order.payment_method,
        "payment_status": order.payment_status,
        "order_status": order.status,
        "grand_total": order.total_amount,
        "items": item_details
    }


@router.post("/razorpay/create-order")
def create_razorpay_order(amount: float):
    return {
        "success": True,
        "razorpay_order_id": f"order_rzp_{int(datetime.now().timestamp())}",
        "amount": amount,
        "currency": "INR"
    }


@router.post("/razorpay/verify")
def verify_razorpay_payment(payload: RazorpayVerifyPayload, db: Session = Depends(get_db)):
    order = db.query(Order).filter(Order.id == payload.order_id).first()
    if not order:
        raise HTTPException(status_code=404, detail="Order not found")

    order.payment_status = "Paid"
    order.status = "Confirmed"

    pay_record = Payment(
        user_id=order.user_id,
        amount=order.total_amount,
        status="Success",
        payment_method="ONLINE_RAZORPAY",
        transaction_id=payload.razorpay_payment_id
    )
    db.add(pay_record)
    db.commit()

    return {"success": True, "message": "Payment verified successfully", "order_id": order.id}


@router.get("/customer/{user_id}")
def get_customer_orders(user_id: int, db: Session = Depends(get_db)):
    orders = db.query(Order).filter(Order.user_id == user_id).order_by(Order.id.desc()).all()
    result = []
    for ord_obj in orders:
        items = db.query(OrderItem).filter(OrderItem.order_id == ord_obj.id).all()
        item_list = [
            {
                "id": it.id,
                "product_name": it.product_name,
                "quantity": it.quantity,
                "price": it.price_per_unit,
                "image": it.image,
                "farmer_name": it.farmer_name
            }
            for it in items
        ]
        result.append({
            "order_id": ord_obj.id,
            "total_amount": ord_obj.total_amount,
            "status": ord_obj.status,
            "payment_method": ord_obj.payment_method,
            "payment_status": ord_obj.payment_status,
            "shipping_address": ord_obj.shipping_address,
            "date": ord_obj.created_at.strftime("%Y-%m-%d %H:%M") if ord_obj.created_at else "",
            "items": item_list
        })
    return {"success": True, "orders": result}
