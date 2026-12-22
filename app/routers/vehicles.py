from fastapi import APIRouter
from app.schemas.vehicle_schema import(
    Vehicle_Create,
    Vehicle_Upate,
    Vehicle_Response
)
from app.services.vehicle_services import(
    get_all_vehicles,
    get_vehicle_id,
    create_vehicle,
    update_vehicle,
    delete_vehicle
)

vehicle_router = APIRouter(prefix="/vehicle" , tags=["vehicles"])

@vehicle_router.get("/")
def read_vehicle():
    return get_all_vehicles()

@vehicle_router.get("/vehicle_id/")
def read_vehicleid(vehicle_id : int):
    return get_vehicle_id(vehicle_id)

@vehicle_router.post("/")
def create(vehicle : Vehicle_Create):
    return create_vehicle(vehicle)

@vehicle_router.put("/{vehicle_id}/")
def update(vehicle_id : int , vehicle : Vehicle_Upate):
    return update_vehicle(vehicle_id , vehicle)

@vehicle_router.delete("/vehicle_id/")
def delete(vehicle_id : int):
    return delete_vehicle(vehicle_id)
