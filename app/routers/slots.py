from fastapi import APIRouter
from app.services.slot_services import (
    create_slot,
    update_slot ,
    delete_slot ,
    get_slot,
    get_slot_id
)
from app.schemas.slot_schema import(
    Create_Slot ,
    Update_Slot ,
    Slot_Response
)
slot_router = APIRouter(prefix="/slots", tags=["slots"])

@slot_router.get("/")
async def read_all_slots():
    return get_slot()

@slot_router.get("/{slot_id}")
async def read_all_sid(slot_id : str):
    return get_slot_id(slot_id)


@slot_router.post("/")
async def create_slots(slots : Create_Slot):
    create_slot(slots)
    return {"Message" : "Slot Created"}

@slot_router.put("/{sid}")
async def update_slots(sid : int ,slots :Update_Slot):
    update_slot(sid , slots)
    return {"Message" : "Slot Updated"}

@slot_router.delete("/{sid}")
async def delete_slots(sid : str):
    
    return delete_slot(sid)
