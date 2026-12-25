from fastapi import FastAPI
from app.database import tables
from app.database.connections import engine, sessionmaker, get_db, Base

from app.routes import crop, fertilizer, user

Base.metadata.create_all(engine)

app = FastAPI(title="AgroNutrient AI")

app.include_router(user.router)
app.include_router(crop.router)
app.include_router(fertilizer.router)
