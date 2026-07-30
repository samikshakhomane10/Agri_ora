from fastapi import APIRouter

router = APIRouter(
    tags=["Home"]
)


@router.get("/")
def home():
    return {
        "message": "Welcome to AgriOra API 🚜🌾",
        "status": "Running Successfully",
        "version": "1.0.0"
    }


@router.get("/health")
def health():
    return {
        "status": "Healthy",
        "server": "AgriOra Backend"
    }