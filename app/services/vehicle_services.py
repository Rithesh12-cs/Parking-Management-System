from fastapi import HTTPException , status
from app.schemas.vehicle_schema import Vehicle_Create , Vehicle_Upate , Vehicle_Response
from app.utils.json_storage import load_vehicles , save_vehicles

def get_all_vehicles():
    data  = load_vehicles()
    if not data:
        return {}
    return data

def get_vehicle_id(id : int):
    data = load_vehicles()
    for item , info in data.items():
        if info["id"] == id:
            return info

    raise HTTPException(
        status_code= status.HTTP_404_NOT_FOUND ,
        detail=f"Vehicle with ID{id} not found"
    )


def create_vehicle(vehicle : Vehicle_Create) -> dict:
    data = load_vehicles()
    if not isinstance(data , dict):
        return {}

    vid = vehicle.id
    for item in data:
        if not isinstance(data , dict):
            continue
        if item.get("id") == id:
            raise HTTPException(
                status_code= status.HTTP_409_CONFLICT ,
                detail=f"Vehicle with ID{vid} already exits"
            )

    created = vehicle.model_dump(mode="json")
    data[int(vid)] = created
    save_vehicles(data)
    return created

def update_vehicle(vehicle_id : int ,user : Vehicle_Upate) -> dict :
    data = load_vehicles()
    if not isinstance(data , dict):
        return {}

    for idx , item in enumerate(data):
        if item["id"]==vehicle_id :
            updates = user.model_dump(mode="json" , exclude_unset=True)
            updates.pop("id"  , None)
            updated = {**item , **updates}
            data[idx] = updated
            save_vehicles(data)
            return updated

    raise HTTPException(
        status_code= status.HTTP_404_NOT_FOUND , 
        detail=f"User with ID{vehicle_id} not found"
    )

#Delete - delete

def delete_vehicle(vehicle_id : int ) -> dict :
    data = load_vehicles()
    if not isinstance(data , dict):
        return {}
    for idx , item in enumerate(data):
        if item["id"] == vehicle_id :
            deleted = data.pop(idx)
            save_vehicles(data)
            return deleted

    raise HTTPException(
        status_code= status.HTTP_404_NOT_FOUND , 
        detail=f"User with ID {vehicle_id} not found"
    )


