from fastapi import APIRouter, HTTPException
from schemas.users import UserCreate, UserLogin
from core.config import supabase
from datetime import datetime

auth = APIRouter(prefix="/users", tags=["users"])

@auth.post("/signup")
async def register_user(user: UserCreate):
    try:
        response = supabase.auth.sign_up({
                "email": user.email,
                "password": user.password,
                "user_type": user.user_type,
                "full_name": user.full_name
            })
        user_data = {
            "full_name": user.full_name,
            "user_type": user.user_type,
            "joined_date": datetime.now().isoformat(),  # This could be auto-set or use current_timestamp
            "email": user.email,  # Optional, if you want to store the email here
        }
        insert_response = supabase.table("profiles").update(user_data).eq("user_id", response.user.id).execute()
        return {"message": "User created successfully"}
    
    except Exception as e:
        raise HTTPException(status_code=500, detail=f"An unexpected error occurred: {str(e)}")

@auth.post("/login")
async def login(user: UserLogin):
    try:
        res = supabase.auth.sign_in_with_password({
            "email": user.email,
            "password": user.password
        })
        if res.user:
            return {"message": "Login successful", "access_token": res.session.access_token}
        else:
            raise HTTPException(status_code=400, detail="Invalid credentials")
    except Exception as e:
        raise HTTPException(status_code=400, detail=str(e))
