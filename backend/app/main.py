from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from contextlib import asynccontextmanager

from app.database import create_tables
from app.routers import users, chat, plans, schedule


@asynccontextmanager
async def lifespan(app: FastAPI):
    # Startup: create DB tables
    await create_tables()
    yield
    # Shutdown: nothing needed


app = FastAPI(
    title="FitCopilot API",
    description="AI-powered fitness and nutrition assistant using RAG",
    version="1.0.0",
    lifespan=lifespan,
)

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],  # Lock down in production
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

app.include_router(users.router)
app.include_router(chat.router)
app.include_router(plans.router)
app.include_router(schedule.router)


@app.get("/", tags=["Health"])
async def health_check():
    return {"status": "ok", "app": "FitCopilot", "version": "1.0.0"}
