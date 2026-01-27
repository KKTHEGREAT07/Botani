from fastapi import UploadFile
from pathlib import Path
from PIL import Image
import io
import numpy as np
from keras.applications.mobilenet_v2 import preprocess_input
from keras.models import load_model
import json

BASE_DIR = Path(__file__).resolve().parent.parent
MODEL_PATH = BASE_DIR / "model" / "botani_model.keras"
CLASS_INDEX_PATH = BASE_DIR / "model" / "class_indices.json"

with open(CLASS_INDEX_PATH, "r") as f:
    class_indices = json.load(f)

index_to_class = {v: k for k, v in class_indices.items()}

model = load_model(MODEL_PATH)

IMAGE_SIZE=(224,224)

def runInference(file: UploadFile):

    image_bytes = file.file.read()
    img = Image.open(io.BytesIO(image_bytes)).convert("RGB")
    img = img.resize(IMAGE_SIZE)
    img_array = np.array(img)
    img_array = np.expand_dims(img_array, axis=0)
    img_array = preprocess_input(img_array)
    preds = model.predict(img_array)

    class_id = int(np.argmax(preds))
    class_name = index_to_class[class_id]
    confidence = float(np.max(preds))
    if confidence < 0.6:
        return {
            "recognised": False,
            "plant_code": None,
            "confidence": confidence
        }

    class_name = index_to_class[class_id]

    return {
        "recognised": True,
        "plant_code": class_name,
        "confidence": confidence
    }
