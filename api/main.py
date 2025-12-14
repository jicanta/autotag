import os
from typing import Optional

from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from sqlalchemy.orm import Session

from . import auth, models, schemas
from .database import Base, SessionLocal, engine
from .routes import auth as auth_routes
from .routes import health, products


def create_app() -> FastAPI:
    Base.metadata.create_all(bind=engine)

    app = FastAPI(title="Autotag API", version="0.1.0")

    origins = os.getenv("CORS_ORIGINS", "*")
    allowed_origins = [origin.strip() for origin in origins.split(",")] if origins else ["*"]

    app.add_middleware(
        CORSMiddleware,
        allow_origins=allowed_origins,
        allow_credentials=True,
        allow_methods=["*"],
        allow_headers=["*"],
    )

    app.include_router(health.router)
    app.include_router(auth_routes.router)
    app.include_router(products.router)

    seed_admin_user()

    return app


def seed_admin_user():
    email = os.getenv("ADMIN_EMAIL", "admin@example.com")
    password = os.getenv("ADMIN_PASSWORD", "admin123")
    name = os.getenv("ADMIN_NAME", "Admin")
    with SessionLocal() as db:
        existing = auth.get_user_by_email(db, email=email)
        if not existing:
            auth.create_user(db, schemas.UserCreate(email=email, password=password, full_name=name))


app = create_app()
