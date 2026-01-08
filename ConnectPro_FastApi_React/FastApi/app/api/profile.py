from fastapi import APIRouter, Depends
from core.supabase import supabase
from core.auth import get_current_user

router = APIRouter()

@router.get("/profile")
def me(user=Depends(get_current_user)):
    profile = supabase.table("profiles").select("*").eq("id", user["sub"]).single().execute()
    return profile.data
