from pydantic import BaseModel, EmailStr

# app/models/user.py
from typing import Literal


class UserCreate(BaseModel):
    full_name: str
    email: EmailStr
    password: str
    role: Literal["client", "developer"]

    class Config:
        schema_extra = {
            "example": {
                "full_name": "John Doe",
                "email": "john@example.com",
                "password": "strongpassword123",
                "role": "client",
            }
        }


class UserLogin(BaseModel):
    email: EmailStr
    password: str
