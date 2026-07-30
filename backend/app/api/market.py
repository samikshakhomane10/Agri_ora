from fastapi import APIRouter, Depends
from sqlalchemy.orm import Session

from app.database.database import get_db
from app.models.farmer import Farmer
from app.schemas.farmer import FarmerCreate

router = APIRouter(
    prefix="/farmers",
    tags=["Farmers"]
)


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


@router.get("/")
def get_farmers(db: Session = Depends(get_db)):
    return db.query(Farmer).all()