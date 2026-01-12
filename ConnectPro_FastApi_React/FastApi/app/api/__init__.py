from fastapi import APIRouter
from api.users import auth
from api.profile import profile
from api.discover import discover
from api.message import message

main_router = APIRouter()

main_router.include_router(auth)
main_router.include_router(profile)
main_router.include_router(discover)
main_router.include_router(message)

