from pydantic import BaseModel
from typing import Optional


class ProfileUpdate(BaseModel):
    full_name: str
    about: Optional[str] = None
    skills: Optional[str] = None
    experience: Optional[str] = None
    major: Optional[str] = None
    address: Optional[str] = None
    image: Optional[str] = None