from fastapi import Depends, HTTPException
from fastapi.security import HTTPBearer, HTTPAuthorizationCredentials
from core.config import supabase

security = HTTPBearer()

def get_current_user(
    credentials: HTTPAuthorizationCredentials = Depends(security),
):
    token = credentials.credentials
    print(token)
    try:
        user = supabase.auth.get_user(token)
        print(user.user.id)
        return user.user
    except Exception:
        raise HTTPException(status_code=401, detail="Invalid or expired token")
