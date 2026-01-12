from fastapi import APIRouter, Depends, HTTPException
from core.auth import get_current_user
from datetime import datetime
from core.supabase import supabase
from crud.message import get_friends, get_connections
discover = APIRouter(prefix='/discover')

@discover.get("")
def onDiscover(user=Depends(get_current_user)):
    profile = supabase.table("profiles").select("*").eq("user_id", user.id).single().execute()
    friends =  get_friends(profile)
    print("friends ----------------- >", friends)
    connections = get_connections(profile)
    count = len(connections.data)
    print("connections----------------> ", connections)
    return {"profile": profile, "friends":friends, "count": count, "connections": connections}