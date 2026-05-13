from pydantic_settings import BaseSettings
from functools import lru_cache


class Settings(BaseSettings):
    DATABASE_URL: str = "postgresql+asyncpg://fituser:fitpass@localhost:5432/fitcopilot"
    GOOGLE_API_KEY: str = ""
    NVIDIA_API_KEY: str = ""
    APP_ENV: str = "development"
    CHROMA_PERSIST_DIR: str = "./chroma_db"

    class Config:
        env_file = ".env"
        extra = "ignore"


@lru_cache()
def get_settings() -> Settings:
    return Settings()
