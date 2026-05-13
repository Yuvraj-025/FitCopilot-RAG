from pydantic import BaseModel
from datetime import datetime
from typing import Any, Optional


class WorkoutPlanCreate(BaseModel):
    user_id: str
    goal: Optional[str] = None


class MealPlanCreate(BaseModel):
    user_id: str
    calorie_target: Optional[int] = None


class WorkoutPlanResponse(BaseModel):
    id: str
    user_id: str
    plan_json: Any
    goal: Optional[str] = None
    created_at: datetime

    class Config:
        from_attributes = True


class MealPlanResponse(BaseModel):
    id: str
    user_id: str
    plan_json: Any
    calorie_target: Optional[int] = None
    created_at: datetime

    class Config:
        from_attributes = True


class ScheduleRequest(BaseModel):
    user_id: str


class ScheduleResponse(BaseModel):
    user_id: str
    schedule: Any
