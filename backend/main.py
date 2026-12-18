
from fastapi import FastAPI, Depends, Body
from sqlalchemy.orm import Session


try:
    from backend import models, schemas
    from backend.database import engine, SessionLocal
except ImportError:
    import models, schemas
    from database import engine, SessionLocal
app = FastAPI(title="AKLEX GROUP")

 model.Base.metadata.create_all(bind=engine)

def get_db():
    db = SessionLocal()
    try:
        yield db
    finally:
        db.close()

@app.get("/")
def home():
    return {
        "message": "Welcome to AKLEX GROUP Website"
    }

@app.get("/about")
def about():
    return {
        "company": "AKLEX GROUP",
        "message": "Welcome to our company"
    }

# Customer Registration

@app.post("/register/customer")
def register_customer(
    data: dict = Body(...),
    db: Session = Depends(get_db)
):
    customer = models.Customer(
        name=data["name"],
        phone=data["phone"],
        email=data.get("email"),
        district=data.get("district"),
        state=data.get("state")
    )

    db.add(customer)
    db.commit()
    db.refresh(customer)

    return {
        "message": "Customer registered successfully",
        "customer_id": customer.id
    }

# Employee Registration

@app.post("/register/employee")
def register_employee(
    data: dict = Body(...),
    db: Session = Depends(get_db)
):
    employee = models.Employee(
        name=data["name"],
        phone=data["phone"],
        email=data.get("email"),
        district=data.get("district"),
        state=data.get("state"),
        qualification=data.get("qualification"),
        experience=data.get("experience")
    )

    db.add(employee)
    db.commit()
    db.refresh(employee)

    return {
            return FileResponse(Path(__file__).parent.parent / "index.html")
    }
@app.get("/style.css")
def style():
    return FileResponse(Path(__file__).parent.parent / "style.css")

@app.get("/script.js")
def script():
    return FileResponse(Path(__file__).parent.parent / "script.js")