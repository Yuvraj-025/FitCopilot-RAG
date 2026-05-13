from pydantic import BaseModel, EmailStr
from datetime import datetime
from typing import Optional


class UserProfileCreate(BaseModel):
    age: Optional[int] = None
    weight_kg: Optional[float] = None
    height_cm: Optional[float] = None
    goal: Optional[str] = None               # bulk / cut / maintenance / strength
    experience_level: Optional[str] = None   # beginner / intermediate / advanced
    diet_preference: Optional[str] = None    # vegetarian / vegan / non-veg / keto
    injuries: Optional[str] = None
    daily_calorie_target: Optional[int] = None


class UserProfileResponse(UserProfileCreate):
    id: str
    user_id: str
    updated_at: datetime

    class Config:
        from_attributes = True


class UserCreate(BaseModel):
    name: str
    email: EmailStr


class UserResponse(BaseModel):
    id: str
    name: str
    email: str
    created_at: datetime
    profile: Optional[UserProfileResponse] = None

    class Config:
        from_attributes = True
