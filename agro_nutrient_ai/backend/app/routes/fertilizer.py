from fastapi import APIRouter, Depends
from sqlalchemy.orm import Session

from app.database.connections import get_db
from app.database.tables import FertilizerRecommendation, User
from app.services.security import get_current_user
from app.schemas.fertilizer import FertilizerInput
from app.services.predictions import SOIL_CODES, predict_fertilizer

router = APIRouter()


@router.post("/api/fertilizer/recommend")
def recommend_fertilizer(
    data: FertilizerInput,
    db: Session = Depends(get_db),
    user: User = Depends(get_current_user),):

    
    is_mock = not SOIL_CODES
    fertilizer = "TEST_RESPONSE" if is_mock else predict_fertilizer(data)

    record = FertilizerRecommendation(
        **data.model_dump(),
        user_id=user.id if user else None,
        predicted_fertilizer=fertilizer,
        model_version=None if is_mock else "1.0",
        is_mock=is_mock,
    )
    db.add(record)
    db.commit()

    return {
        "success": True,
        "id": record.id,
        "recommendation": {"fertilizer In Ration N-P-K": fertilizer},
        "is_mock": is_mock,
    }