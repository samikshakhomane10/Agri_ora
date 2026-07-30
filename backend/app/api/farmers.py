from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.orm import Session

from app.database.database import get_db
from app.models.farmer import Farmer
from app.models.user import User
from app.schemas.farmer import FarmerCreate, FarmerUpdate

router = APIRouter(
    prefix="/farmers",
    tags=["Farmers"]
)


def _serialize_farmer(farmer: Farmer):
    return {
        "id": farmer.id,
        "name": farmer.name,
        "village": farmer.village,
        "district": farmer.district,
        "mobile": farmer.mobile,
        "email": farmer.email,
    }


def _resolve_farmer(db: Session, identifier: int):
    try:
        farmer_id = int(identifier)
    except (TypeError, ValueError):
        raise HTTPException(status_code=400, detail="Invalid farmer identifier") from None

    farmer = db.query(Farmer).filter(Farmer.id == farmer_id).first()
    if farmer:
        return farmer

    user = db.query(User).filter(User.id == farmer_id).first()
    if user:
        farmer = db.query(Farmer).filter(Farmer.email.ilike(user.email)).first()
        if farmer:
            return farmer

        farmer = Farmer(
            name=user.full_name or user.email.split("@")[0].capitalize(),
            village="",
            district="",
            mobile=user.phone or "",
            email=user.email,
        )
        db.add(farmer)
        db.commit()
        db.refresh(farmer)
        return farmer

    raise HTTPException(status_code=404, detail="Farmer not found")


@router.post("/add")
def add_farmer(farmer: FarmerCreate, db: Session = Depends(get_db)):

    new_farmer = Farmer(
        name=farmer.name,
        village=farmer.village,
        district=farmer.district,
        mobile=farmer.mobile,
        email=farmer.email
    )

    db.add(new_farmer)
    db.commit()
    db.refresh(new_farmer)

    return {
        "message": "Farmer Added Successfully"
    }


@router.get("/{identifier}")
def get_farmer_profile(identifier: int, db: Session = Depends(get_db)):
    farmer = _resolve_farmer(db, identifier)
    return _serialize_farmer(farmer)


@router.put("/{identifier}")
def update_farmer_profile(identifier: int, farmer_update: FarmerUpdate, db: Session = Depends(get_db)):
    farmer = _resolve_farmer(db, identifier)

    if farmer_update.name is not None:
        farmer.name = farmer_update.name
    if farmer_update.village is not None:
        farmer.village = farmer_update.village
    if farmer_update.district is not None:
        farmer.district = farmer_update.district
    if farmer_update.mobile is not None:
        farmer.mobile = farmer_update.mobile

    db.commit()
    db.refresh(farmer)

    return {
        "message": "Profile updated successfully",
        "farmer": _serialize_farmer(farmer)
    }


@router.get("/")
def get_farmers(db: Session = Depends(get_db)):
    return db.query(Farmer).all()