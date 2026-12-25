from sqlalchemy import (
    Boolean, Column, DateTime, Float, ForeignKey, Integer, String, Text, func
)

from app.database.connections import Base


class Record:
    """Columns every table has."""
    id = Column(Integer, primary_key=True)
    created_at = Column(
        DateTime(timezone=True), server_default=func.now(), nullable=False
    )


class User(Record, Base):
    __tablename__ = "users"
    full_name = Column(String(100), nullable=False)
    email = Column(String(255), unique=True, index=True, nullable=False)
    password_hash = Column(String(255), nullable=False)


class CropRecommendation(Record, Base):
    __tablename__ = "crop_recommendations"
    user_id = Column(Integer, ForeignKey("users.id"), index=True)
    nitrogen = Column(Float, nullable=False)
    phosphorus = Column(Float, nullable=False)
    potassium = Column(Float, nullable=False)
    ph = Column(Float, nullable=False)
    temperature = Column(Float, nullable=False)
    humidity = Column(Float, nullable=False)
    rainfall = Column(Float, nullable=False)
    predicted_crop = Column(String(100), nullable=False)
    model_version = Column(String(20))
    is_mock = Column(Boolean, nullable=False)


class FertilizerRecommendation(Record, Base):
    __tablename__ = "fertilizer_recommendations"
    user_id = Column(Integer, ForeignKey("users.id"), index=True)
    nitrogen = Column(Float, nullable=False)
    phosphorus = Column(Float, nullable=False)
    potassium = Column(Float, nullable=False)
    temperature = Column(Float, nullable=False)
    humidity = Column(Float, nullable=False)
    moisture = Column(Float, nullable=False)
    soil_type = Column(String(50), nullable=False)
    crop = Column(String(50), nullable=False)
    predicted_fertilizer = Column(String(100), nullable=False)
    model_version = Column(String(20))
    is_mock = Column(Boolean, nullable=False)


class Feedback(Record, Base):
    __tablename__ = "feedback"
    user_id = Column(Integer, ForeignKey("users.id"))
    crop_recommendation_id = Column(Integer, ForeignKey("crop_recommendations.id"))
    fertilizer_recommendation_id = Column(
        Integer, ForeignKey("fertilizer_recommendations.id")
    )
    message = Column(Text, nullable=False)