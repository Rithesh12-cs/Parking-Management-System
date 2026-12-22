
from fastapi import APIRouter
from app.schemas.parking_schema import Parking_Create, Parking_Update
from app.services.parking_services import (
    get_records,
    get_record_id,
    create_parking,
    update_slot,
    delete_slot
)

parking_router = APIRouter(
    prefix="/parking",
    tags=["Parking Records"]
)


@parking_router.get("/")
def read_all_records():
    return get_records()


@parking_router.get("/{record_id}")
def read_record_by_id(record_id: int):
    return get_record_id(record_id)


@parking_router.post("/")
def create_record(parking: Parking_Create):
    return create_parking(parking)


@parking_router.put("/{record_id}")
def update_record(record_id: int, parking: Parking_Update):
    return update_slot(record_id, parking)


@parking_router.delete("/{record_id}")
def delete_record(record_id: int):
    return delete_slot(record_id)
