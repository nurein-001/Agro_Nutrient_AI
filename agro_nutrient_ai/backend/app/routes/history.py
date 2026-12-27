from fastapi import APIRouter, Depends
from sqlalchemy import select
from sqlalchemy.orm import Session

from app.database.connections import get_db
from app.database.tables import CropRecommendation, FertilizerRecommendation, User
from app.services.security import get_current_user

router = APIRouter(tags=["History"])


def user_records( db:Session, table, user_id:int):
    query = select(table).where(table.user_id == user_id)
    records = db.scalars(query).all()
    return [
        {column.name: getattr(record, column.name) for column in table.__table__.columns}
        for record in records
    ]


@router.get("/api/history")
def history( db:Session = Depends(get_db), user: User = Depends(get_current_user)):
    return {
        "crop": user_records(db, CropRecommendation, user.id),
        "fertilizer": user_records(db, FertilizerRecommendation, user.id),
    }