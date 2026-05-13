from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.ext.asyncio import AsyncSession
from sqlalchemy import select
from sqlalchemy.orm import selectinload

from app.database import get_db
from app.models.plan import WorkoutPlan, MealPlan
from app.schemas.plan import (
    WorkoutPlanCreate, WorkoutPlanResponse,
    MealPlanCreate, MealPlanResponse,
)
from app.services.plan_service import generate_workout_plan, generate_meal_plan

router = APIRouter(prefix="/plans", tags=["Plans"])


@router.post("/workout", response_model=WorkoutPlanResponse)
async def create_workout_plan(payload: WorkoutPlanCreate, db: AsyncSession = Depends(get_db)):
    try:
        plan = await generate_workout_plan(db, payload.user_id, payload.goal)
        return plan
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))


@router.post("/meal", response_model=MealPlanResponse)
async def create_meal_plan(payload: MealPlanCreate, db: AsyncSession = Depends(get_db)):
    try:
        plan = await generate_meal_plan(db, payload.user_id, payload.calorie_target)
        return plan
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))


@router.get("/{user_id}", response_model=dict)
async def get_user_plans(user_id: str, db: AsyncSession = Depends(get_db)):
    workout_result = await db.execute(
        select(WorkoutPlan)
        .where(WorkoutPlan.user_id == user_id)
        .order_by(WorkoutPlan.created_at.desc())
    )
    meal_result = await db.execute(
        select(MealPlan)
        .where(MealPlan.user_id == user_id)
        .order_by(MealPlan.created_at.desc())
    )
    workouts = workout_result.scalars().all()
    meals = meal_result.scalars().all()

    return {
        "workout_plans": [
            {"id": p.id, "goal": p.goal, "created_at": str(p.created_at), "plan_json": p.plan_json}
            for p in workouts
        ],
        "meal_plans": [
            {"id": p.id, "calorie_target": p.calorie_target, "created_at": str(p.created_at), "plan_json": p.plan_json}
            for p in meals
        ],
    }
