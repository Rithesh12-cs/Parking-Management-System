from fastapi import FastAPI
from app.routers.users import user_router
from app.routers.vehicles import vehicle_router
from app.routers.slots import slot_router
from app.routers.parking import parking_router
from app.routers.payments import payment_router
app = FastAPI(
    title="Parking Management API",
    description="API for managing parking operations",
    version="1.0.0"
)

@app.get("/")
def home():
    return {"message": "Parking Management API"}

app.include_router(user_router)
app.include_router(slot_router)
app.include_router(vehicle_router)
app.include_router(parking_router)
app.include_router(payment_router)