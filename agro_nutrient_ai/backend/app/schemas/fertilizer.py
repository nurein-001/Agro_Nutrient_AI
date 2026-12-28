from pydantic import BaseModel, Field


class FertilizerInput(BaseModel):
    nitrogen: float = Field(ge=0, description="Nitrogen content in the soil")
    phosphorus: float = Field(ge=0, description="Phosphorus content in the soil")
    potassium: float = Field(ge=0, description="Potassium content in the soil")
    soil_type: str = Field(min_length=1, description="Type of soil")
    crop: str = Field(min_length=1, description="Crop to be planted")
    temperature: float = Field(ge=-273.15, description="Temperature in Celsius")
    humidity: float = Field(ge=0, le=100, description="Humidity percentage")
    moisture: float = Field(ge=0, le=100, description="Soil moisture percentage")


class FertilizerOutput(BaseModel):
    fertilizer: str = Field(description="Recommended fertilizer in N-P-K ratio")
    
