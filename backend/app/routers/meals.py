from fastapi import APIRouter
from app.schemas.meal import Meal
from app.schemas.search import SearchFilters
from app.services.meal_service import search_meals
from app.data.sample_meals import sample_meals

router = APIRouter(prefix="/meals", tags=["Meals"])

@router.post("/search", response_model=list[Meal])
def search_meals_endpoint(filters: SearchFilters) -> list[Meal]:
  return search_meals(sample_meals, filters)
