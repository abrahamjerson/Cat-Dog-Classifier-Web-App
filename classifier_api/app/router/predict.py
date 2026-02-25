import torch
from fastapi import APIRouter, UploadFile, File, HTTPException

from app.models import load_model
from app.services import read_uploaded_image, predict_with_confidence


router = APIRouter(prefix="/classifier", tags=["classifier"])

device = torch.device("cuda" if torch.cuda.is_available() else "cpu")

CLASS_NAMES = ["Cat", "Dog"]

model= load_model(class_names = CLASS_NAMES, device = device)


@router.post("/predict")
async def predict(file: UploadFile = File(...)):
    image = await read_uploaded_image(file)
    result = predict_with_confidence(model = model, image = image, device = device, class_name = CLASS_NAMES)

    return {
        "filename": file.filename,
        **result
    }
