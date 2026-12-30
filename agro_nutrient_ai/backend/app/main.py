import os

from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware

from app.database import tables  # noqa: F401 - registers models on Base.metadata
from app.database.connections import Base, engine
from app.routes import crop, feedback, fertilizer, history, profile, user

Base.metadata.create_all(engine)

app = FastAPI(title="AgroNutrient AI")

app.add_middleware(
    CORSMiddleware,
    allow_origins=[
        origin.strip()
        for origin in os.getenv(
            "ALLOWED_ORIGINS",
            "http://localhost:5173,http://127.0.0.1:5173,https://agro-nutrient-ai.vercel.app",
        ).split(",")
        if origin.strip()
    ],
    allow_methods=["GET", "POST"],
    allow_headers=["Authorization", "Content-Type"],
)


app.include_router(user.router)
app.include_router(crop.router)
app.include_router(fertilizer.router)
app.include_router(history.router)
app.include_router(feedback.router)
app.include_router(profile.router)

