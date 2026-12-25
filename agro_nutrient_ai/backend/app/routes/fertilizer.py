from fastapi import APIRouter

from app.schemas.fertilizer import FertilizerInput

router = APIRouter()


@router.post("/api/fertilizer/recommend")
def recommend_fertilizer(data: FertilizerInput):
    return {
        "success": True,
        "recommendation": {"fertilizer": "TEST_RESPONSE"},
        "is_mock": True,
    }
