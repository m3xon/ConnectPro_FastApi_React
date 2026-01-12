from pydantic import BaseModel, EmailStr

# app/models/user.py
from typing import Literal


class UserCreate(BaseModel):
    full_name: str
    email: EmailStr
    password: str
    user_type: Literal["client", "developer"]

    class Config:
        schema_extra = {
            "example": {
                "full_name": "John Doe",
                "email": "john@example.com",
                "password": "strongpassword123",
                "user_type": "client",
            }
        }


class UserLogin(BaseModel):
    email: EmailStr
    password: str
