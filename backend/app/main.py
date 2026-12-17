
from fastapi import FastAPI

from app.api.profile import router as profile_router
from app.api.auth import router as auth_router
from app.api.skills import router as skills_router
from app.api.dashboard import router as dashboard_router


app = FastAPI(
    title="ORVANTA API",
    description="AI-Powered Career & Placement Intelligence Platform",
    version="1.0.0"
)


@app.get("/")
def home():
    return {
        "message": "Welcome to ORVANTA!",
        "tagline": "Navigate Your Future.",
        "status": "Running successfully"
    }


@app.get("/health")
def health_check():
    return {
        "status": "healthy",
        "application": "ORVANTA"
    }


# Register API routes
app.include_router(auth_router)
app.include_router(profile_router)
app.include_router(skills_router)
app.include_router(dashboard_router)
