from pydantic import BaseModel, Field

class CropInput(BaseModel):
    nitrogen: float = Field(ge=0, description="Nitrogen content in the soil")
    phosphorus: float = Field(ge=0, description="Phosphorus content in the soil")
    potassium: float = Field(ge=0, description="Potassium content in the soil")
    ph: float = Field(ge=0, le=14, description="pH level of the soil")
    temperature: float = Field(ge=-273.15, description="Temperature in Celsius")
    humidity: float = Field(ge=0, le=100, description="Humidity percentage")
    rainfall: float = Field(ge=0, description="Rainfall in mm")
