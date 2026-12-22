
from fastapi import HTTPException, status
from app.schemas.parking_schema import Parking_Create, Parking_Update
from app.utils.json_storage import load_parking_Records, save_parking_Records


def get_records():
    data = load_parking_Records()
    return data if data else {}


def get_record_id(record_id: int):
    data = load_parking_Records()

    record = data.get(str(record_id))

    if record is None:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail=f"Parking record {record_id} not found"
        )

    return record


def create_parking(parking: Parking_Create) -> dict:
    data = load_parking_Records()

    if not isinstance(data, dict):
        data = {}

    rid = str(parking.record_id)

    if rid in data:
        raise HTTPException(
            status_code=status.HTTP_409_CONFLICT,
            detail=f"Record ID {rid} already exists"
        )

    created = parking.model_dump(mode="json")
    data[rid] = created

    save_parking_Records(data)

    return created


def update_slot(rid: int, parking: Parking_Update) -> dict:
    data = load_parking_Records()

    if not isinstance(data, dict):
        data = {}

    key = str(rid)

    if key not in data:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail=f"Parking record {rid} not found"
        )

    updates = parking.model_dump(
        mode="json",
        exclude_unset=True
    )

    updates.pop("record_id", None)

    updated = {**data[key], **updates}

    data[key] = updated
    save_parking_Records(data)

    return updated


def delete_slot(rid: int) -> dict:
    data = load_parking_Records()
    key = str(rid)
    if key not in data:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail=f"Parking record {rid} not found"
        )
    deleted = data.pop(key)
    save_parking_Records(data)
    return deleted
