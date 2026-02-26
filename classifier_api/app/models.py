import torch
import torch.nn as nn  
from pathlib import Path
from torchvision import models as tv_models

# Paths
PROJECT_ROOT = Path(__file__).resolve().parents[1]
MODEL_PATH = PROJECT_ROOT / "models" / "best_model.pth" 

def build_model(num_classes = 2):
    model = tv_models.resnet50(weights = None)
    num_features = model.fc.in_features

    model.fc = nn.Sequential(
    nn.Linear(num_features, 512),
    nn.ReLU(),
    nn.Dropout(0.3),
    nn.Linear(512, num_classes)
    )
    return model

def load_model(class_names, device, model_path = None):
    model_path = Path(model_path) if model_path else MODEL_PATH
    if not MODEL_PATH.exists():
        raise FileNotFoundError(f"Model not found at {MODEL_PATH}")
     
    model = build_model(num_classes= len(class_names))
    state_dict = torch.load(model_path, map_location=device)
    model.load_state_dict(state_dict)
    model.to(device)
    model.eval()
    return model
