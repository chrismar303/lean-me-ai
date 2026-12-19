from fastapi import FastAPI
from app.routers.meals import router as meal_router

app = FastAPI(title="LeanMe AI")

app.include_router(meal_router)

@app.get("/health")
def health_check() -> dict[str, str]:
    return {"status": "ok"}