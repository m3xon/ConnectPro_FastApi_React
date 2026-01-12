from core.supabase import supabase

def get_friends(profile):
    rooms = get_rooms(profile)
    if len(rooms.data) is 0:
        return None
    print("room ---------------------> " , rooms)
    if profile.data["user_type"] is "client":
        friendIds = [room["developer_id"] for room in rooms.data]
    else:
        friendIds = [room["client_id"] for room in rooms.data]
    friends = supabase.table("profiles").select("id, full_name, image, about, skills, address").in_("id", friendIds).execute()
    return friends

def get_connections(profile):
    rooms = get_rooms(profile)
    roomIds = [room["id"] for room in rooms.data]
    if profile.data["user_type"] == 'client':
        connections = supabase.table("profiles").select("*").eq("user_type", "developer").in_("room_id",roomIds).execute()
    else:
        connections = supabase.table("profiles").select("*").eq("user_type", "client").in_("room_id",roomIds).execute()
    return connections
    
def get_rooms(profile):
    if profile.data["user_type"] is "client":
        rooms = supabase.table("rooms").select("*").eq("client_id", profile.data["id"]).execute()
    else:
        rooms = supabase.table("rooms").select("*").eq("developer_id", profile.data["id"]).execute()
    return rooms

def get_current_room(profile, chatter):
    if chatter is None:
        print("chatter ---------------->  ", chatter)

        return None
    else:
        if profile.data["user_type"] is "client":
            roomId = supabase.table("rooms").select("id").eq("client_id", profile.data["id"]).eq("developer_id", chatter).execute()
        else:
            roomId = supabase.table("rooms").select("id").eq("developer_id", profile.data["id"]).eq("client_id", chatter).execute()
        return roomId
