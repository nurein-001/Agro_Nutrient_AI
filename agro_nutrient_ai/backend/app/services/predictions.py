from functools import lru_cache
from pathlib import Path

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
    number = int(load_crop_model().predict(features)[0])
    return CROP_NAMES.get(number, f"UNNAMED_CLASS_{number}")