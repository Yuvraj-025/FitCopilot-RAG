"""
Generates and saves workout plans and meal plans using RAG chains.
"""
from sqlalchemy.ext.asyncio import AsyncSession
from sqlalchemy import select
from sqlalchemy.orm import selectinload

from app.models.user import User
from app.models.plan import WorkoutPlan, MealPlan
from app.rag.engine import run_workout_plan, run_meal_plan
from app.services.profile_service import build_profile_context, build_anonymous_context


async def generate_workout_plan(
    db: AsyncSession, user_id: str, goal: str | None = None
) -> WorkoutPlan:
    """Generate a structured workout plan and save to DB."""
    result = await db.execute(
        select(User).where(User.id == user_id).options(selectinload(User.profile))
    )
    user = result.scalar_one_or_none()
    profile_context = build_profile_context(user) if user else build_anonymous_context()

    # Use profile goal if not specified
    effective_goal = goal or (user.profile.goal if user and user.profile else "general fitness")
    prompt = f"Create a {effective_goal} workout plan for this user."

    plan_json = await run_workout_plan(prompt, profile_context)

    plan = WorkoutPlan(user_id=user_id, plan_json=plan_json, goal=effective_goal)
    db.add(plan)
    await db.flush()
    return plan


async def generate_meal_plan(
    db: AsyncSession, user_id: str, calorie_target: int | None = None
) -> MealPlan:
    """Generate a structured meal plan and save to DB."""
    result = await db.execute(
        select(User).where(User.id == user_id).options(selectinload(User.profile))
    )
    user = result.scalar_one_or_none()
    profile_context = build_profile_context(user) if user else build_anonymous_context()

    effective_calories = calorie_target or (
        user.profile.daily_calorie_target if user and user.profile else 2000
    )
    diet_pref = user.profile.diet_preference if user and user.profile else "non-veg"
    prompt = (
        f"Create a {diet_pref} Indian daily meal plan for {effective_calories} calories. "
        f"Include calorie and protein counts for each food item."
    )

    plan_json = await run_meal_plan(prompt, profile_context)

    plan = MealPlan(user_id=user_id, plan_json=plan_json, calorie_target=effective_calories)
    db.add(plan)
    await db.flush()
    return plan


async def generate_schedule(user_id: str, workout_plan: WorkoutPlan | None, meal_plan: MealPlan | None) -> dict:
    """Combine workout + meal plan into a weekly schedule overview."""
    schedule = {}
    days = ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"]

    if workout_plan and isinstance(workout_plan.plan_json, dict):
        weekly = workout_plan.plan_json.get("weekly_plan", {})
        for day in days:
            if day in weekly:
                schedule[day] = {
                    "workout": weekly[day],
                    "meal_summary": f"Follow your {meal_plan.plan_json.get('calorie_target', 'planned')} kcal meal plan" if meal_plan else None,
                }
            else:
                schedule[day] = {"workout": "Rest Day", "meal_summary": None}
    else:
        for day in days:
            schedule[day] = {"workout": "No workout plan generated yet", "meal_summary": None}

    return schedule
