from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.ext.asyncio import AsyncSession
from sqlalchemy import select

from app.database import get_db
from app.models.plan import WorkoutPlan, MealPlan
from app.schemas.plan import ScheduleRequest, ScheduleResponse
from app.services.plan_service import generate_schedule

router = APIRouter(prefix="/schedule", tags=["Schedule"])


@router.post("/generate", response_model=ScheduleResponse)
async def create_schedule(payload: ScheduleRequest, db: AsyncSession = Depends(get_db)):
    try:
        # Get latest workout and meal plans
        workout_result = await db.execute(
            select(WorkoutPlan)
            .where(WorkoutPlan.user_id == payload.user_id)
            .order_by(WorkoutPlan.created_at.desc())
            .limit(1)
        )
        meal_result = await db.execute(
            select(MealPlan)
            .where(MealPlan.user_id == payload.user_id)
            .order_by(MealPlan.created_at.desc())
            .limit(1)
        )
        workout_plan = workout_result.scalar_one_or_none()
        meal_plan = meal_result.scalar_one_or_none()

        schedule = await generate_schedule(payload.user_id, workout_plan, meal_plan)
        return ScheduleResponse(user_id=payload.user_id, schedule=schedule)
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))


@router.get("/{user_id}", response_model=ScheduleResponse)
async def get_schedule(user_id: str, db: AsyncSession = Depends(get_db)):
    """Convenience endpoint — generates schedule from latest plans."""
    workout_result = await db.execute(
        select(WorkoutPlan)
        .where(WorkoutPlan.user_id == user_id)
        .order_by(WorkoutPlan.created_at.desc())
        .limit(1)
    )
    meal_result = await db.execute(
        select(MealPlan)
        .where(MealPlan.user_id == user_id)
        .order_by(MealPlan.created_at.desc())
        .limit(1)
    )
    workout_plan = workout_result.scalar_one_or_none()
    meal_plan = meal_result.scalar_one_or_none()
    schedule = await generate_schedule(user_id, workout_plan, meal_plan)
    return ScheduleResponse(user_id=user_id, schedule=schedule)
