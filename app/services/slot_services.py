from fastapi import HTTPException, status

from app.schemas.slot_schema import Create_Slot, Update_Slot
from app.utils.json_storage import load_slots, save_slots


def get_slot() -> dict:
    return load_slots()


def get_available_slots() -> dict:
    return {
        slot_id: slot
        for slot_id, slot in load_slots().items()
        if str(slot.get("status", "")).lower() == "available"
    }


def get_slot_id(slot_id: str) -> dict:
    slot = load_slots().get(slot_id)
    if slot is None:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail=f"Slot with ID {slot_id} not found",
        )
    return slot


def create_slot(slot: Create_Slot) -> dict:
    data = load_slots()
    slot_id = slot.slot_id
    if slot_id in data:
        raise HTTPException(
            status_code=status.HTTP_409_CONFLICT,
            detail=f"Slot with ID {slot_id} already exists",
        )

    created = slot.model_dump(mode="json")
    data[slot_id] = created
    save_slots(data)
    return created


def update_slot(slot_id: str, slot: Update_Slot) -> dict:
    data = load_slots()
    current = data.get(slot_id)
    if current is None:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail=f"Slot with ID {slot_id} not found",
        )

    updates = slot.model_dump(mode="json", exclude_unset=True, exclude_none=True)
    new_slot_id = updates.pop("slot_id", slot_id)
    if new_slot_id != slot_id and new_slot_id in data:
        raise HTTPException(
            status_code=status.HTTP_409_CONFLICT,
            detail=f"Slot with ID {new_slot_id} already exists",
        )

    updated = {**current, **updates, "slot_id": new_slot_id}
    if new_slot_id != slot_id:
        del data[slot_id]
    data[new_slot_id] = updated
    save_slots(data)
    return updated


def delete_slot(slot_id: str) -> dict:
    data = load_slots()
    deleted = data.pop(slot_id, None)
    if deleted is None:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail=f"Slot with ID {slot_id} not found",
        )
    save_slots(data)
    return deleted
