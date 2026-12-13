from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from fastapi.staticfiles import StaticFiles

from app.routers.categories import router as categories_router
from app.routers.tasks import router as tasks_router

from app.database import Base, engine
from app import models

app = FastAPI(
    title="Task Manager API",
    description="API для управління завданнями",
    version="1.0.0"
)

# CORS
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Database
Base.metadata.create_all(bind=engine)

# API routes
app.include_router(tasks_router)
app.include_router(categories_router)

# Frontend
app.mount(
    "/",
    StaticFiles(directory="frontend", html=True),
    name="frontend"
)
