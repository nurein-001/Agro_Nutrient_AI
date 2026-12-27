from pydantic import BaseModel, Field

class CropInput(BaseModel):
    nitrogen: float = Field(ge=0, le=140, description="Nitrogen ratio in the soil")
    phosphorus: float = Field(ge=5, le=145, description="Phosphorus ratio in the soil")
    potassium: float = Field(ge=5, le=205, description="Potassium ratio in the soil")
    ph: float = Field(ge=3.5, le=10, description="pH level of the soil")
    temperature: float = Field(ge=8.8, le=43.7, description="Temperature in Celsius")
    humidity: float = Field(ge=14.2, le=100, description="Humidity percentage")
    rainfall: float = Field(ge=20.2, le=298.6, description="Rainfall in mm")
