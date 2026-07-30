from pydantic import BaseModel

class CartCreate(BaseModel):
    product_name: str
    price: float
    quantity: int