import io
from pathlib import Path
import torch
import torch.nn as nn
import torch.nn.functional as F
from PIL import Image
from fastapi import APIRouter, UploadFile, File, HTTPException
from torchvision import models, transforms

router = APIRouter(prefix="/classifier", tags=["classifier"])

# Paths
PROJECT_ROOT = Path(__file__).resolve().parents[2]
MODEL_PATH = PROJECT_ROOT / "models" / "best_model.pth" 

# Device
device = torch.device("cuda" if torch.cuda.is_available() else "cpu")

CLASS_NAMES = ["Cat", "Dog"]

# Transform
inference_transform = transforms.Compose([
    transforms.Resize((224, 224)),
    transforms.ToTensor(),
    transforms.Normalize(
        mean = [0.485, 0.456, 0.406],
        std = [0.229, 0.224, 0.225]
    )
])

def build_model(num_classes = 2):
    model = models.resnet50(weights = None)
    num_features = model.fc.in_features

    model.fc = nn.Sequential(
    nn.Linear(num_features, 512),
    nn.ReLU(),
    nn.Dropout(0.3),
    nn.Linear(512, num_classes)
    )
    return model

def load_model():
    if not MODEL_PATH.exists():
        raise FileNotFoundError(f"Model not found at {MODEL_PATH}")
     
    model = build_model(num_classes= len(CLASS_NAMES))
    model.load_state_dict(torch.load(MODEL_PATH, map_location = device))
    model.to(device)
    model.eval()
    return model

model = load_model()

@router.post("/predict")
async def predict(file: UploadFile = File(...)):
    if file.content_type and not file.content_type.startswith("image/"):
        raise HTTPException(status_code = 400, detail = "Upload a valid image")

    try:
        contents = await file.read()
        image = Image.open(io.BytesIO(contents)).convert("RGB")
    except Exception:
        raise HTTPException(status_code = 400, detail = "Couldn't read the image")

    x = inference_transform(image).unsqueeze(0).to(device)

    with torch.no_grad():
        logits = model(x)
        probs = F.softmax(logits, dim = 1)
        confidence, pred_ix = torch.max(probs, dim = 1)

    pred_idx = pred_ix.item()
    confidence = confidence.item()

    return {
        "filename": file.filename,
        "predicted_class": CLASS_NAMES[pred_idx],
        "confidence_percent": round(confidence * 100, 2),
        "probabilities": {
            CLASS_NAMES[i]: round(float(probs[0, i].item()), 6)
            for i in range(len(CLASS_NAMES))
        }
        
    }
