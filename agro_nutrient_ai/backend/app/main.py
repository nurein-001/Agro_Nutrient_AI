from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware


from app.database import tables
from app.database.connections import engine, sessionmaker, get_db, Base

from app.routes import crop, fertilizer, user, history, feedback, profile
import os

Base.metadata.create_all(engine)

app = FastAPI(title="AgroNutrient AI")

app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:5173", "http://127.0.0.1:5173"],
    allow_methods=["GET", "POST"],
    allow_headers=["Authorization", "Content-Type"],
    allow_origins=os.getenv("ALLOWED_ORIGINS", "http://localhost:5173").split(","),
)


app.include_router(user.router)
app.include_router(crop.router)
app.include_router(fertilizer.router)
app.include_router(history.router)
app.include_router(feedback.router)
app.include_router(profile.router)

