from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware

from app.api.routes.schedule_routes import router as schedule_router
from app.core.config import settings


# Create the FastAPI application
app = FastAPI(
    title="AI Stress-Aware Schedule Assistant API",
    description="Backend API for schedule image analysis and stress checking.",
    version="1.0.0"
)


# Allow the React frontend to connect to this backend
app.add_middleware(
    CORSMiddleware,
    allow_origins=[settings.frontend_url],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)


# Register the schedule routes
app.include_router(schedule_router, prefix="/api/schedule", tags=["Schedule"])


@app.get("/")
def root():
    """
    Simple test route to check if backend is running.
    """
    return {"message": "AI Stress-Aware Schedule Assistant API is running"}