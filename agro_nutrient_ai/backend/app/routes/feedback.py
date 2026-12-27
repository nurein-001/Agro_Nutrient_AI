from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.orm import Session

from app.database.connections import get_db
from app.database.tables import (CropRecommendation, Feedback, FertilizerRecommendation, User)
from app.schemas.feedback import FeedbackCreate
from app.services.security import get_optional_user

router = APIRouter(tags=["Feedback"])


@router.post("/api/feedback", status_code=201)
def send_feedback(data: FeedbackCreate, db: Session = Depends(get_db), user: User = Depends(get_optional_user),):
    user_id = user.id if user else None

    for table, record_id in (
        (CropRecommendation, data.crop_recommendation_id),
        (FertilizerRecommendation, data.fertilizer_recommendation_id),):
        if record_id is None:
            continue
        record = db.get(table, record_id)
        
        if record is None or record.user_id not in (None, user_id):
            raise HTTPException(404, "Recommendation not found.")

    db.add(Feedback(**data.model_dump(), user_id=user_id))
    db.commit()
    return {"success": True}