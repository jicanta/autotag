import json
from datetime import datetime
from typing import List

from sqlalchemy import Boolean, Column, DateTime, Float, ForeignKey, Integer, String, Text
from sqlalchemy.orm import relationship, validates

from .database import Base


class User(Base):
    __tablename__ = "users"

    id = Column(Integer, primary_key=True, index=True)
    email = Column(String, unique=True, index=True, nullable=False)
    full_name = Column(String, nullable=True)
    hashed_password = Column(String, nullable=False)
    is_active = Column(Boolean, default=True)
    created_at = Column(DateTime, default=datetime.utcnow)


class Product(Base):
    __tablename__ = "products"

    id = Column(Integer, primary_key=True, index=True)
    owner_id = Column(Integer, ForeignKey("users.id"), nullable=False)
    name = Column(String, nullable=False)
    sku = Column(String, unique=True, index=True, nullable=False)
    price = Column(Float, nullable=False)
    currency = Column(String, default="USD")
    status = Column(String, default="draft")
    channel = Column(String, default="web")
    stock = Column(Integer, default=0)
    tags = Column(Text, default="[]")
    created_at = Column(DateTime, default=datetime.utcnow)
    updated_at = Column(DateTime, default=datetime.utcnow, onupdate=datetime.utcnow)
    owner = relationship("User", backref="products")

    @validates("tags")
    def validate_tags(self, key, value):
        # Ensure tags are stored as JSON array text
        if isinstance(value, list):
            return json.dumps(value)
        return value or "[]"

    def tags_as_list(self) -> List[str]:
        try:
            parsed = json.loads(self.tags or "[]")
            return parsed if isinstance(parsed, list) else []
        except Exception:
            return []
