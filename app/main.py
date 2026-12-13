
from fastapi import (
    FastAPI,
    Depends,
    HTTPException,
    Request
)

from fastapi.staticfiles import StaticFiles
from fastapi.templating import Jinja2Templates

from sqlalchemy.orm import Session
from sqlalchemy.exc import IntegrityError

from pydantic import BaseModel, Field

from app.database import Base, engine, get_db
from app.models import Product


# -----------------------------------------
# 1. Database initialization
# -----------------------------------------

Base.metadata.create_all(bind=engine)


# -----------------------------------------
# 2. Create FastAPI application
# -----------------------------------------

app = FastAPI(
    title="Python Store Management API",
    description="Store Management Dashboard API",
    version="1.0.0"
)


# -----------------------------------------
# 3. Static files configuration
# -----------------------------------------

app.mount(
    "/static",
    StaticFiles(directory="app/static"),
    name="static"
)


# -----------------------------------------
# 4. HTML templates configuration
# -----------------------------------------

templates = Jinja2Templates(
    directory="app/templates"
)


# -----------------------------------------
# 5. Pydantic schemas
# -----------------------------------------

class ProductCreate(BaseModel):
    name: str = Field(min_length=1, max_length=100)
    price: float = Field(gt=0)
    stock: int = Field(ge=0)
    category: str | None = None


class ProductUpdate(BaseModel):
    name: str = Field(min_length=1, max_length=100)
    price: float = Field(gt=0)
    stock: int = Field(ge=0)
    category: str | None = None


# -----------------------------------------
# 6. Dashboard route
# -----------------------------------------

@app.get("/")
def dashboard(request: Request):
    return templates.TemplateResponse(
        request=request,
        name="index.html",
        context={}
    )


# -----------------------------------------
# 7. Health check endpoint
# -----------------------------------------

@app.get("/health")
def health():
    return {
        "status": "healthy"
    }


# -----------------------------------------
# 8. Get all products
# -----------------------------------------

@app.get("/api/products")
def get_products(db: Session = Depends(get_db)):

    products = db.query(Product).all()

    return products


# -----------------------------------------
# 9. Create a product
# -----------------------------------------

@app.post("/api/products", status_code=201)
def create_product(
    product: ProductCreate,
    db: Session = Depends(get_db)
):

    existing = (
        db.query(Product)
        .filter(Product.name == product.name)
        .first()
    )

    if existing:
        raise HTTPException(
            status_code=409,
            detail="Product already exists"
        )

    new_product = Product(
        **product.model_dump()
    )

    db.add(new_product)

    try:
        db.commit()
    except IntegrityError:
        db.rollback()
        raise HTTPException(
            status_code=409,
            detail="Product already exists"
        )

    db.refresh(new_product)

    return new_product


# -----------------------------------------
# 10. Search products
# -----------------------------------------

@app.get("/api/products/search")
def search_product(
    name: str,
    db: Session = Depends(get_db)
):

    products = (
        db.query(Product)
        .filter(Product.name.ilike(f"%{name}%"))
        .all()
    )

    return products


# -----------------------------------------
# 11. Update a product
# -----------------------------------------

@app.put("/api/products/{product_id}")
def update_product(
    product_id: int,
    product: ProductUpdate,
    db: Session = Depends(get_db)
):

    existing = (
        db.query(Product)
        .filter(Product.id == product_id)
        .first()
    )

    if not existing:
        raise HTTPException(
            status_code=404,
            detail="Product not found"
        )

    for key, value in product.model_dump().items():
        setattr(existing, key, value)

    try:
        db.commit()
    except IntegrityError:
        db.rollback()
        raise HTTPException(
            status_code=409,
            detail="Product name already exists"
        )

    db.refresh(existing)

    return existing


# -----------------------------------------
# 12. Delete a product
# -----------------------------------------

@app.delete("/api/products/{product_id}")
def delete_product(
    product_id: int,
    db: Session = Depends(get_db)
):

    product = (
        db.query(Product)
        .filter(Product.id == product_id)
        .first()
    )

    if not product:
        raise HTTPException(
            status_code=404,
            detail="Product not found"
        )

    db.delete(product)
    db.commit()

    return {
        "message": "Product deleted successfully"
    }

