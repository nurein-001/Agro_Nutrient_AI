from functools import lru_cache
from pathlib import Path
from fastapi import HTTPException
from app.schemas.fertilizer import FertilizerInput
import joblib
import pandas as pd

from app.schemas.crop import CropInput

MODEL_DIR = Path(__file__).resolve().parents[2] / "models"

# Fill this in ONLY from your partner's list, e.g. {0: "name", 1: "name"}
CROP_NAMES: dict[int, str] = {}


@lru_cache
def load_crop_model():
    # Loads the first time it's needed, then reuses it
    return joblib.load(MODEL_DIR / "crop_recommendation.pkl")


def predict_crop(data: CropInput) -> str:
    features = pd.DataFrame([{
        "N": data.nitrogen,
        "P": data.phosphorus,
        "K": data.potassium,
        "temperature": data.temperature,
        "humidity": data.humidity,
        "ph": data.ph,
        "rainfall": data.rainfall,
    }])
    
    CROP_NAMES: dict[int, str] = {
    0: "rice", 1: "maize", 2: "chickpea", 3: "kidneybeans",
    4: "pigeonpeas", 5: "mothbeans", 6: "mungbean", 7: "blackgram",
    8: "lentil", 9: "pomegranate", 10: "banana", 11: "mango",
    12: "grapes", 13: "watermelon", 14: "muskmelon", 15: "apple",
    16: "orange", 17: "papaya", 18: "coconut", 19: "cotton",
    20: "jute", 21: "coffee",
}
    number = int(load_crop_model().predict(features)[0])
    return CROP_NAMES.get(number, f"UNNAMED_CLASS_{number}")


SOIL_CODES: dict[str, int] = {
    "sandy": 0, "red": 0,
    "loamy": 1, "black": 1,
    "clayey": 2,
}

CROP_CODES = {
    "maize": 0, "sugarcane": 1, "cotton": 2, "tobacco": 3, "paddy": 4,
    "barley": 5, "wheat": 6, "millets": 7, "oil seeds": 8,
    "pulses": 9, "ground nuts": 10,
}

FERTILIZER_NAMES = {
    300: "Urea", 130: "DAP", 232: "14-35-14", 220: "28-28",
    111: "17-17-17", 110: "20-20", 122: "10-26-26",
}


@lru_cache
def load_fertilizer_model():
    return joblib.load(MODEL_DIR / "Fertilizer_Prediction.pkl")


def get_code(value: str, codes: dict[str, int], label: str) -> int:
    key = value.strip().lower()
    if key not in codes:
        raise HTTPException(422, f"Unknown {label}. Choose from: {', '.join(codes)}")
    return codes[key]


def predict_fertilizer(data: FertilizerInput) -> str:
    features = pd.DataFrame([{
        "Temparature": data.temperature,
        "Humidity ": data.humidity,
        "Moisture": data.moisture,
        "Soil Type": get_code(data.soil_type, SOIL_CODES, "soil type"),
        "Crop Type": get_code(data.crop, CROP_CODES, "crop"),
        "Nitrogen": data.nitrogen,
        "Potassium": data.potassium,
        "Phosphorous": data.phosphorus,
    }])
    number = int(load_fertilizer_model().predict(features)[0])
    return FERTILIZER_NAMES[number]