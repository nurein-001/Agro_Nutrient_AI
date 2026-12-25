import pickle
import joblib
from pathlib import Path

for path in Path("models").glob("*.pkl"):
    print("\n---", path.name, "---")
    try:
        with open(path, "rb") as file:
            model = joblib.load(file)
    except Exception as error:
        print("Could not load:", repr(error))
        continue

    print("Type:", type(model))
    print("Inputs:", getattr(model, "feature_names_in_", "not stored"))
    print("Outputs:", getattr(model, "classes_", "not stored"))
    print("Details:", model)