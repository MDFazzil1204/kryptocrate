
from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware

from app.storage_routes import router as storage_router

app = FastAPI(
    title="Cloud Storage Explorer API",
    description="Backend API for our cloud storage application",
    version="1.0.0"
)

# Allow our React frontend to communicate with FastAPI
app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:5173"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)
app.include_router(storage_router)

@app.get("/")
def home():
    return {
        "message": "Welcome to Cloud Storage Explorer API!"
    }

@app.get("/api/health")
def health():
    return {
        "status": "healthy",
        "application": "Cloud Storage Explorer",
        "backend": "FastAPI"
    }
