from app.utils.json_storage import load_users , save_users
from fastapi import HTTPException,status
from app.schemas.user_schema import User_Create , User_Update , User_Response

#Retrival --Get
def get_user():
    data = load_users()
    if not data:
        return {}
    return data

def get_userid(id: int):
    data = load_users()

    for uid, info in data.items():
        if int(info["id"]) == id:
            return info

    raise HTTPException(
        status_code=status.HTTP_404_NOT_FOUND,
        detail=f"User with ID {id} not Found"
    )

#Creation --- Post
def create_user(user : User_Create) -> dict :
    data = load_users()
    if not isinstance(user , dict):
        return {}
    user_id = user.id

    for item in data:
        if not isinstance(item , dict):
            continue
        if item.get("id") == id:
            raise HTTPException(
                status_code= status.HTTP_409_CONFLICT ,
                detail=f"User Id{id} already exits"
            )
    created = user.model_dump(mode="json")
    data[str(user_id)] = created
    save_users(data)
    return created


#Updating --- put
def update_user(user_id : int ,user : User_Update) -> dict :
    data = load_users()
    if not isinstance(data , dict):
        return {}

    for idx , item in enumerate(data):
        if item["id"]==user_id :
            updates = user.model_dump(mode="json" , exclude_unset=True)
            updates.pop("id"  , None)
            updated = {**item , **updates}
            data[idx] = updated
            save_users(data)
            return updated

    raise HTTPException(
        status_code= status.HTTP_404_NOT_FOUND , 
        detail=f"User with ID{user_id} not found"
    )

#Delete - delete

def delete_user(user_id : int ) -> dict :
    data = load_users()
    if not isinstance(data , dict):
        return {}
    for idx , item in enumerate(data):
        if item["id"] == user_id :
            deleted = data.pop(idx)
            save_users(data)
            return deleted

    raise HTTPException(
        status_code= status.HTTP_404_NOT_FOUND , 
        detail=f"User with ID {user_id} not found"
    )

    


