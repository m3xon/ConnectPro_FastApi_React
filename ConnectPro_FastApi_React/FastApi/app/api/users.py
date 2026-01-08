from fastapi import APIRouter, HTTPException
from schemas.users import UserCreate, UserLogin
from core.config import supabase

router = APIRouter(prefix="/users", tags=["users"])

@router.post("/register")
async def register_user(user: UserCreate):
    # Check if user exists
    existing_user = supabase.table("users").select("*").eq("email", user.email).execute()
    if existing_user.data:
        raise HTTPException(status_code=400, detail="Email already registered")
    
    # Insert new user
    supabase.table("users").insert({
        "full_name": user.full_name,
        "email": user.email,
        "password": user.password,  # ideally hashed
        "role": user.role
    }).execute()
    
    return {"message": "User created successfully"}

@router.post("/login")
async def login(user: UserLogin):
    try:
        res = supabase.auth.sign_in({
            "email": user.email,
            "password": user.password
        })
        if res.user:
            return {"message": "Login successful", "access_token": res.session.access_token}
        else:
            raise HTTPException(status_code=400, detail="Invalid credentials")
    except Exception as e:
        raise HTTPException(status_code=400, detail=str(e))
