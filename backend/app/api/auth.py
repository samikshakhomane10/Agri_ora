from fastapi import APIRouter, Depends, HTTPException, status
from pydantic import BaseModel
from sqlalchemy.orm import Session

from app.database.database import get_db
from app.models.farmer import Farmer
from app.models.user import User
from app.services.auth_service import (
    verify_password,
    hash_password,
    create_access_token,
    create_refresh_token,
    decode_token
)

router = APIRouter(
    prefix="/auth",
    tags=["Authentication"]
)


class LoginRequest(BaseModel):
    email: str
    password: str


class RefreshRequest(BaseModel):
    refresh_token: str


@router.post("/login")
def login(credentials: LoginRequest, db: Session = Depends(get_db)):
    email = credentials.email.strip().lower()
    password = credentials.password.strip()

    user = db.query(User).filter(User.email.ilike(email)).first()

    if user is None:
        # Automatically create a farmer account for first-time farmer login
        user = User(
            full_name=email.split("@")[0].capitalize(),
            email=email,
            password=hash_password(password),
            role="farmer"
        )
        db.add(user)
        db.commit()
        db.refresh(user)
    else:
        # Verify password (supports hashed and legacy plain text)
        if not verify_password(password, user.password):
            raise HTTPException(
                status_code=401,
                detail="Invalid Password"
            )

    farmer = db.query(Farmer).filter(Farmer.email.ilike(email)).first()

    if farmer is None:
        farmer = Farmer(
            name=user.full_name or email.split("@")[0].capitalize(),
            village="",
            district="",
            mobile=user.phone or "",
            email=user.email
        )
        db.add(farmer)
        db.commit()
        db.refresh(farmer)
    else:
        if not farmer.name:
            farmer.name = user.full_name or email.split("@")[0].capitalize()
        if not farmer.mobile and user.phone:
            farmer.mobile = user.phone
        if not farmer.email:
            farmer.email = user.email
        db.commit()

    token_data = {"user_id": user.id, "email": user.email, "role": user.role}
    access_token = create_access_token(token_data)
    refresh_token = create_refresh_token({"user_id": user.id})

    return {
        "message": "Login Successful",
        "access_token": access_token,
        "refresh_token": refresh_token,
        "token_type": "bearer",
        "id": user.id,
        "user_id": user.id,
        "farmer_id": farmer.id,
        "user": farmer.name or user.full_name,
        "name": farmer.name or user.full_name,
        "full_name": user.full_name,
        "email": user.email,
        "phone": user.phone,
        "mobile": farmer.mobile or user.phone or "",
        "village": farmer.village or "",
        "district": farmer.district or "",
        "role": user.role
    }


@router.post("/refresh")
def refresh_token_endpoint(payload: RefreshRequest, db: Session = Depends(get_db)):
    data = decode_token(payload.refresh_token)
    if data.get("type") != "refresh":
        raise HTTPException(status_code=400, detail="Invalid token type")

    user_id = data.get("user_id")
    user = db.query(User).filter(User.id == user_id).first()
    if not user:
        raise HTTPException(status_code=404, detail="User not found")

    new_access_token = create_access_token({"user_id": user.id, "email": user.email, "role": user.role})
    return {
        "access_token": new_access_token,
        "token_type": "bearer"
    }