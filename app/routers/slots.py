from fastapi import APIRouter

from app.schemas.slot_schema import Create_Slot, Update_Slot
from app.services.slot_services import (
    create_slot,
    delete_slot,
    get_available_slots,
    get_slot,
    get_slot_id,
    update_slot,
)

slot_router = APIRouter(prefix="/slots", tags=["slots"])


@slot_router.post("/")
def create_slots(slot: Create_Slot):
    return create_slot(slot)


@slot_router.get("/")
def read_all_slots():
    return get_slot()


@slot_router.get("/available")
def read_available_slots():
    return get_available_slots()


@slot_router.get("/{slot_id}")
def read_slot(slot_id: str):
    return get_slot_id(slot_id)


@slot_router.put("/{slot_id}")
def update_slots(slot_id: str, slot: Update_Slot):
    return update_slot(slot_id, slot)


@slot_router.delete("/{slot_id}")
def delete_slots(slot_id: str):
    return delete_slot(slot_id)
