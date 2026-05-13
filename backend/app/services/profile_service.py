"""
Builds a rich profile context string from a user's profile,
injected into RAG prompts for personalization.
"""
from app.models.user import User, UserProfile


def build_profile_context(user: User) -> str:
    """Convert user + profile into a readable context string for prompts."""
    if not user:
        return "No user profile available."

    lines = [f"Name: {user.name}"]

    profile: UserProfile | None = user.profile
    if not profile:
        lines.append("Profile: Not set up yet.")
        return "\n".join(lines)

    if profile.age:
        lines.append(f"Age: {profile.age} years")
    if profile.weight_kg:
        lines.append(f"Weight: {profile.weight_kg} kg")
    if profile.height_cm:
        lines.append(f"Height: {profile.height_cm} cm")
    if profile.goal:
        lines.append(f"Fitness Goal: {profile.goal}")
    if profile.experience_level:
        lines.append(f"Experience Level: {profile.experience_level}")
    if profile.diet_preference:
        lines.append(f"Diet Preference: {profile.diet_preference}")
    if profile.daily_calorie_target:
        lines.append(f"Daily Calorie Target: {profile.daily_calorie_target} kcal")
    if profile.injuries:
        lines.append(f"Injuries/Limitations: {profile.injuries}")

    # Auto-calculate BMR and TDEE if we have enough data
    if profile.weight_kg and profile.height_cm and profile.age:
        bmr = (10 * profile.weight_kg) + (6.25 * profile.height_cm) - (5 * profile.age) + 5
        lines.append(f"Estimated BMR: {round(bmr)} kcal/day")

    return "\n".join(lines)


def build_anonymous_context() -> str:
    return "No user profile provided. Give general advice."
