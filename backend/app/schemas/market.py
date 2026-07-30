from pydantic import BaseModel


class MarketPriceCreate(BaseModel):
    crop_name: str
    market_name: str
    price: float