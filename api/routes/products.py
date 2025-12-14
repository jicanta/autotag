import json
from typing import List

from fastapi import APIRouter, Depends, HTTPException, status
from sqlalchemy.orm import Session

from .. import models, schemas
from ..deps import get_active_user, get_db_session

router = APIRouter(prefix="/products", tags=["products"])


@router.get("", response_model=List[schemas.ProductOut])
def list_products(db: Session = Depends(get_db_session), user=Depends(get_active_user)):
    records = (
        db.query(models.Product)
        .filter(models.Product.owner_id == user.id)
        .order_by(models.Product.created_at.desc())
        .all()
    )
    return [product_to_schema(p) for p in records]


@router.post("", response_model=schemas.ProductOut, status_code=status.HTTP_201_CREATED)
def create_product(
    payload: schemas.ProductCreate,
    db: Session = Depends(get_db_session),
    user=Depends(get_active_user),
):
    product = models.Product(
        owner_id=user.id,
        name=payload.name,
        sku=payload.sku,
        price=payload.price,
        currency=payload.currency,
        status=payload.status,
        channel=payload.channel,
        stock=payload.stock,
        tags=json.dumps(payload.tags),
    )
    db.add(product)
    db.commit()
    db.refresh(product)
    return product_to_schema(product)


@router.get("/{product_id}", response_model=schemas.ProductOut)
def get_product(
    product_id: int,
    db: Session = Depends(get_db_session),
    user=Depends(get_active_user),
):
    product = (
        db.query(models.Product)
        .filter(models.Product.id == product_id, models.Product.owner_id == user.id)
        .first()
    )
    if not product:
        raise HTTPException(status_code=404, detail="Product not found")
    return product_to_schema(product)


@router.put("/{product_id}", response_model=schemas.ProductOut)
def update_product(
    product_id: int,
    payload: schemas.ProductUpdate,
    db: Session = Depends(get_db_session),
    user=Depends(get_active_user),
):
    product = (
        db.query(models.Product)
        .filter(models.Product.id == product_id, models.Product.owner_id == user.id)
        .first()
    )
    if not product:
        raise HTTPException(status_code=404, detail="Product not found")

    for field, value in payload.model_dump(exclude_unset=True).items():
        if field == "tags" and value is not None:
            setattr(product, "tags", json.dumps(value))
        else:
            setattr(product, field, value)

    db.add(product)
    db.commit()
    db.refresh(product)
    return product_to_schema(product)


@router.delete("/{product_id}", status_code=status.HTTP_204_NO_CONTENT)
def delete_product(
    product_id: int,
    db: Session = Depends(get_db_session),
    user=Depends(get_active_user),
):
    product = (
        db.query(models.Product)
        .filter(models.Product.id == product_id, models.Product.owner_id == user.id)
        .first()
    )
    if not product:
        raise HTTPException(status_code=404, detail="Product not found")
    db.delete(product)
    db.commit()
    return None


def product_to_schema(product: models.Product) -> schemas.ProductOut:
    return schemas.ProductOut(
        id=product.id,
        owner_id=product.owner_id,
        name=product.name,
        sku=product.sku,
        price=product.price,
        currency=product.currency,
        status=product.status,
        channel=product.channel,
        stock=product.stock,
        tags=product.tags_as_list(),
        created_at=product.created_at,
        updated_at=product.updated_at,
    )
