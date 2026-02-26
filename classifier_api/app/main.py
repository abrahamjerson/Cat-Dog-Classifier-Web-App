from fastapi import FastAPI
from app.router.predict import router as predict_router

app = FastAPI(
    title = "Dog vs Cat Classifier API",
    description = "ResNet50 Model + Custom CNN for Cat vs Dog Image Classification",
    version = "1.0.0"
)

app.include_router(predict_router)

@app.get("/")
def root():
    return {"message": "The classifier API is running", "docs": "/docs"}

