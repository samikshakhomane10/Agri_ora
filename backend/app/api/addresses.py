from fastapi import APIRouter, Depends, HTTPException
from pydantic import BaseModel
from sqlalchemy.orm import Session

from app.database.database import get_db
from app.models.address import Address

router = APIRouter(
    prefix="/addresses",
    tags=["Addresses"]
)


class AddressCreateRequest(BaseModel):
    user_id: int = 1
    full_name: str
    phone: str
    flat_house: str
    area_street: str = ""
    city: str
    state: str = "Maharashtra"
    pincode: str
    is_default: bool = True


@router.get("/{user_id}")
def get_user_addresses(user_id: int, db: Session = Depends(get_db)):
    addresses = db.query(Address).filter(Address.user_id == user_id).all()
    return {"user_id": user_id, "addresses": addresses}


@router.post("")
@router.post("/")
@router.post("/add")
def add_address(payload: AddressCreateRequest, db: Session = Depends(get_db)):
    if payload.is_default:
        db.query(Address).filter(Address.user_id == payload.user_id).update({"is_default": False})

    new_addr = Address(
        user_id=payload.user_id,
        full_name=payload.full_name,
        phone=payload.phone,
        flat_house=payload.flat_house,
        area_street=payload.area_street or payload.flat_house,
        city=payload.city,
        state=payload.state or "Maharashtra",
        pincode=payload.pincode,
        is_default=payload.is_default
    )
    db.add(new_addr)
    db.commit()
    db.refresh(new_addr)

    return {"success": True, "message": "Address saved successfully", "address": new_addr}


@router.delete("/{address_id}")
def delete_address(address_id: int, db: Session = Depends(get_db)):
    addr = db.query(Address).filter(Address.id == address_id).first()
    if not addr:
        raise HTTPException(status_code=404, detail="Address not found")

    db.delete(addr)
    db.commit()

    return {"success": True, "message": "Address deleted"}
