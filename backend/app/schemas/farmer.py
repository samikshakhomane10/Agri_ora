from typing import Optional

from pydantic import BaseModel


class FarmerCreate(BaseModel):
    name: str
    village: str
    district: str
    mobile: str
    email: str


class FarmerUpdate(BaseModel):
    name: Optional[str] = None
    village: Optional[str] = None
    district: Optional[str] = None
    mobile: Optional[str] = None