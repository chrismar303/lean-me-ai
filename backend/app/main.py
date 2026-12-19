import os
from dotenv import load_dotenv
from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from app.routers.meals import router as meal_router

load_dotenv()

app = FastAPI(title="LeanMe AI")

allowed_origins = [
    origin.strip()
    for origin in os.getenv("ALLOWED_ORIGINS", "").split(",")
    if origin.strip()
]

app.add_middleware(
    CORSMiddleware,
    allow_origins=allowed_origins,
    allow_credentials=False,  # TODO: Revisit when authentication is implemented
    allow_methods=["GET", "POST"],
    allow_headers=["Content-Type"]
)

app.include_router(meal_router)

@app.get("/health")
def health_check() -> dict[str, str]:
    return {"status": "ok"}