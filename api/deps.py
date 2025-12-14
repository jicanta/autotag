from fastapi import Depends
from sqlalchemy.orm import Session

from .auth import get_current_active_user
from .database import get_db
from .models import User


def get_db_session(db: Session = Depends(get_db)) -> Session:
    return db


def get_active_user(current_user: User = Depends(get_current_active_user)) -> User:
    return current_user
