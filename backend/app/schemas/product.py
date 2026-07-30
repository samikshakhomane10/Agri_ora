from typing import Optional

from pydantic import BaseModel


class ProductCreate(BaseModel):
    name: str
    category: str
    price: float
    quantity: int
    image: Optional[str] = None
    farmer_name: Optional[str] = None
    location: Optional[str] = None
    description: Optional[str] = None
    unit: Optional[str] = None
    farmer_id: Optional[int] = None


class ProductResponse(ProductCreate):
    id: int

    class Config:
        from_attributes = True