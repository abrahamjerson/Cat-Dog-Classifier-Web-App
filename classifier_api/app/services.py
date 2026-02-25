import io
import torch
import torch.nn.functional as F
from PIL import Image, UnidentifiedImageError
from fastapi import HTTPException, UploadFile
from torchvision import transforms

inference_transform = transforms.Compose([
    transforms.Resize((224, 224)),
    transforms.ToTensor(),
    transforms.Normalize(
        mean = [0.485, 0.456, 0.406],
        std = [0.229, 0.224, 0.225]
    )
])

async def read_uploaded_image(file: UploadFile):
    if file.content_type and not file.content_type.startswith("image/"):
        raise HTTPException(status_code = 400, detail = "Upload a valid image")

    try:
        contents = await file.read()
        image = Image.open(io.BytesIO(contents)).convert("RGB")
        return image
    except UnidentifiedImageError:
        raise HTTPException(status_code = 400, detail = "Invalid image")
    except Exception:
        raise HTTPException(status_code = 400, detail = "Couldn't read the image")

def preprocess_image(image, device):
    x = inference_transform(image).unsqueeze(0)
    return x.to(device)

def predict_with_confidence(model, image, device, class_name):
    x = preprocess_image(image, device)

    with torch.no_grad():
        logits = model(x)
        probs = F.softmax(logits, dim = 1)
        confidence, pred_ix = torch.max(probs, dim = 1)

    pred_idx = pred_ix.item()
    confidence = confidence.item()

    return {
        "predicted_class": class_name[pred_idx],
        "predicted index": pred_idx,
        "confidence": round(confidence * 100, 2),
        "confidence_percent": round(confidence * 100, 2),
        "probabilities": {
            class_name[i]: round(float(probs[0, i].item()), 6) 
            for i in range(len(class_name))
            }
    }