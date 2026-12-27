from fastapi import APIRouter, Depends
from sqlalchemy.orm import Session

from app.database.connections import get_db
from app.database.tables import CropRecommendation, User
from app.services.predictions import predict_crop
from app.services.security import get_optional_user
from app.schemas.crop import CropInput

router = APIRouter()


@router.post("/api/crop/recommend")
def recommend_crop(
    data: CropInput,
    db: Session = Depends(get_db),
    user: User | None = Depends(get_optional_user),
):
    crop = predict_crop(data)
    is_mock = crop.startswith("UNNAMED_CLASS_")

    record = CropRecommendation(
        **data.model_dump(),
        user_id=user.id if user else None,
        predicted_crop=crop,
        model_version="1.0",
        is_mock=is_mock,
    )
    db.add(record)
    db.commit()

    return {
        "success": True,
        "id": record.id,
        "recommendation": {"crop": crop},
        "is_mock": is_mock,
    }