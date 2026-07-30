from pydantic import BaseModel, EmailStr
from typing import Optional


class UserCreate(BaseModel):
    full_name: str
    email: str
    password: str
    phone: Optional[str] = None

    class Config:
        orm_mode = True


class CustomerRegisterRequest(BaseModel):
    name: Optional[str] = None
    full_name: Optional[str] = None
    email: str
    phone: str
    password: str


class CustomerRegisterResponse(BaseModel):
    success: bool
    message: str
    user_id: Optional[int] = None