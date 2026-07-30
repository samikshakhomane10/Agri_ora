import os
import uuid
from pathlib import Path

from fastapi import APIRouter, Depends, File, Form, HTTPException, UploadFile
from sqlalchemy.orm import Session

from app.database.database import get_db
from app.models.farmer import Farmer
from app.models.product import Product
from app.models.user import User
from app.schemas.product import ProductCreate

router = APIRouter(
    prefix="/products",
    tags=["Products"]
)

UPLOAD_DIR = Path(__file__).resolve().parent.parent.parent / "uploads"
UPLOAD_DIR.mkdir(exist_ok=True)


def _save_uploaded_image(upload_file: UploadFile | None):
    if not upload_file or not upload_file.filename:
        return ""

    filename = f"{uuid.uuid4().hex}{Path(upload_file.filename).suffix.lower()}"
    file_path = UPLOAD_DIR / filename

    with file_path.open("wb") as buffer:
        buffer.write(upload_file.file.read())

    return f"/uploads/{filename}"


def _resolve_farmer_from_identifier(db: Session, farmer_id: int):
    if not farmer_id:
        raise HTTPException(status_code=400, detail="Farmer ID is required")

    farmer = db.query(Farmer).filter(Farmer.id == farmer_id).first()
    if farmer:
        return farmer

    user = db.query(User).filter(User.id == farmer_id).first()
    if user:
        farmer = db.query(Farmer).filter(Farmer.email.ilike(user.email)).first()
        if farmer:
            return farmer

    raise HTTPException(status_code=404, detail="Farmer not found")


@router.post("/add")
def add_product(
    name: str = Form(...),
    category: str = Form(...),
    price: float = Form(...),
    quantity: int = Form(...),
    farmer_name: str = Form(""),
    location: str = Form(""),
    description: str = Form(""),
    unit: str = Form("kg"),
    farmer_id: int = Form(...),
    image: UploadFile | None = File(None),
    db: Session = Depends(get_db)
):
    if not farmer_id:
        raise HTTPException(status_code=400, detail="Farmer ID is required")

    _resolve_farmer_from_identifier(db, farmer_id)

    image_path = _save_uploaded_image(image)

    new_product = Product(
        name=name,
        category=category,
        price=price,
        quantity=quantity,
        image=image_path,
        farmer_name=farmer_name,
        location=location,
        description=description,
        unit=unit,
        farmer_id=farmer_id,
        approval_status="Approved"
    )

    db.add(new_product)
    db.commit()
    db.refresh(new_product)

    # Invalidate marketplace homepage cache so new product shows up instantly
    try:
        from app.api.marketplace import _HOME_CACHE
        _HOME_CACHE["data"] = None
        _HOME_CACHE["timestamp"] = 0
    except Exception:
        pass

    return {
        "message": "Product Added Successfully",
        "product": new_product.name,
        "farmer_id": new_product.farmer_id
    }


@router.get("/")
def get_products(db: Session = Depends(get_db)):
    return db.query(Product).all()


@router.get("/farmer/{farmer_id}")
def get_products_by_farmer(farmer_id: int, db: Session = Depends(get_db)):
    _resolve_farmer_from_identifier(db, farmer_id)
    return db.query(Product).filter(Product.farmer_id == farmer_id).all()


@router.get("/{product_id}")
def get_product(product_id: int, db: Session = Depends(get_db)):
    product = db.query(Product).filter(Product.id == product_id).first()

    if product:
        return product

    return {
        "message": "Product Not Found"
    }