from pydantic import BaseModel, Field

class FeedbackCreate(BaseModel):
    message: str = Field(min_length=3, max_length=1000)
    crop_recommendation_id: int | None = None
    fertilizer_recommendation_id: int | None = None
