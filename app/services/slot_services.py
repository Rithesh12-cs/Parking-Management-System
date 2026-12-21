from fastapi import HTTPException , status
from app.schemas.slot_schema import Create_Slot , Update_Slot , Slot_Response
from app.utils.json_storage import load_slots , save_slots

def get_slot():
    data = load_slots
    if not data:
        return {}
    return data
def get_slot_id(id : str):
    data = load_slots()
    for sid , info in data.items():
        if str(info["id"]) == id:
            return info

    raise HTTPException(
        status_code=status.HTTP_404_NOT_FOUND , 
        detail= f"Slot with ID{id} not found"
    )

def create_slot(slot : Create_Slot) -> dict :
    data = load_slots()
    if not isinstance(data , dict):
        return {}
    sid = slot.slot_id
    for item in data:
        if not isinstance(data , dict):
            continue
        if item.get("id") == sid :
            raise HTTPException(
                status_code= status.HTTP_409_CONFLICT ,
                detail= f"Slot with {sid} already exits"
            )
    created = slot.model_dump(mode="json")
    data[str(sid)] = created
    save_slots(data)
    return created

def update_slot(sid : int ,slot : Update_Slot) -> dict:
    data = load_slots()
    if not isinstance(data , dict):
        return {}
    for idx , item in enumerate(data):
        if item["id"]==sid :
            updates = slot.model_dump(mode="json" , exclude_unset=True)
            updates.pop("id"  , None)
            updated = {**item , **updates}
            data[idx] = updated
            save_slots(data)
            return updated

    raise HTTPException(
        status_code=status.HTTP_404_NOT_FOUND,
        detail=f"Slot with ID {sid} not found",
    )

def delete_slot(sid : str) -> dict:
    data = load_slots()
    if not isinstance(data , dict):
        return {}
    for idx , info in data.items():
        if str(info["slot_id"]) == sid :
            deleted = data.pop(idx)
            save_slots(deleted)
            return deleted

    raise HTTPException(
        status_code= status.HTTP_404_NOT_FOUND , 
        detail= f"Slot with ID {sid} not found"
    )