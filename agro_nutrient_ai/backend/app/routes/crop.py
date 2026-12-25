from fastapi import APIRouter

from app.schemas.crop import CropInput
from app.services.predictions import predict_crop

router = APIRouter()


@router.post("/api/crop/recommend")
def recommend_crop(data: CropInput):
    return {
        "success": True,
        "recommendation": {"crop": predict_crop(data)},
        "is_mock": False,
    }

