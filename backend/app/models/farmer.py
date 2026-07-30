from sqlalchemy import Column, Integer, String
from app.database.database import Base


class Farmer(Base):
    __tablename__ = "farmers"

    id = Column(Integer, primary_key=True, index=True)
    name = Column(String(100), nullable=False)
    village = Column(String(100))
    district = Column(String(100))
    mobile = Column(String(15))
    email = Column(String(100))