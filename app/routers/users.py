from fastapi import APIRouter
from app.services.user_services import (
    get_user,
    get_userid,
    create_user,
    update_user,
    delete_user
)
from app.schemas.user_schema import(
    User_Create,
    User_Update,
    User_Response
)
user_router = APIRouter(prefix="/users" , tags=["users"])

@user_router.get("/")
def read_all_users():
    return get_user()

@user_router.get("/{user_id}")
def read_userid(user_id : int):
    return get_userid(user_id)

@user_router.post("/")
def create(users : User_Create):
    return create_user(users)

@user_router.put("/{user_id}")
def update(user_id : int , users : User_Update):
    return update_user(user_id , users)

@user_router.delete("/{user_id}")
def delete(user_id : int):
    return delete_user(user_id)