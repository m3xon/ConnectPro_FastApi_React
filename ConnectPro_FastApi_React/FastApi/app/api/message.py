from fastapi import APIRouter, Depends, HTTPException
from core.supabase import supabase
from core.auth import get_current_user
from datetime import datetime
from uuid import UUID
from crud.message import get_current_room, get_friends
message = APIRouter(prefix='/message')

@message.get("")
def onMessage(friend_id: UUID, user=Depends(get_current_user)):
    profile = supabase.table("profiles").select("*").eq("user_id", user.id).single().execute()
    if friend_id is not None:
        print("friend -------------------->", friend_id)
        chatter = friend_id
    else: 
        chatter = None
    roomId = get_current_room(profile, chatter)
    print("currentRoom ---------------->", roomId.data[0]["id"])
    friends = get_friends(profile)
    print("friends ---------------->", friends)
    # return {"profile": profile, "friends": friends.data, "roomId": roomId}
    return {"profile": profile, "friends": friends.data, "roomId": roomId.data[0]["id"]}

@message.get("/connect")
def onConnect(friend_id: UUID, user=Depends(get_current_user)):
    profile = supabase.table("profiles").select("*").eq("user_id", user.id).single().execute()
    if profile.data["user_type"] is "client":
            client_id = str(profile.data["id"])
            developer_id = str(friend_id)
    else:
        client_id = str(friend_id)
        developer_id = str(profile.data["id"])
        #print("client----------->", client_id,"------------------------->", developer_id )
    created_at = str(datetime.now())
    try:
        room = supabase.table("rooms").insert({"client_id": client_id, "developer_id": developer_id, "created_at":created_at}).execute()
        supabase.table("profiles").update({"room_id": room.data[0]["id"]}).in_("id", [client_id,developer_id]).execute()
    except Exception as e:
        if "unique violation" in str(e):
            raise HTTPException(status_code=400, detail="Room already exists, client and developer are already connected")
        else:
            raise HTTPException(status_code=500, detail="An unexpected error occurred")
        
    return room.data[0]["id"]
    
    
