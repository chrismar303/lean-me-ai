from app.schemas.meal import Meal
from app.schemas.search import MealSortOption, SearchFilters

def filter_meals(meals: list[Meal], filters: SearchFilters) -> list[Meal]:
    filtered_meals = meals.copy()

    if filters.max_calories is not None:
        filtered_meals = [meal for meal in filtered_meals if meal.calories <= filters.max_calories]
    if filters.min_protein is not None:
        filtered_meals = [meal for meal in filtered_meals if meal.protein >= filters.min_protein]
    if filters.vegetarian:
        filtered_meals = [meal for meal in filtered_meals if meal.vegetarian]
    return filtered_meals

def sort_meals(meals: list[Meal], sort_by: MealSortOption | None = None) -> list[Meal]:
    match sort_by:
       case 'calories-asc':
          return sorted(meals, key=lambda meal: meal.calories)
       case 'protein-desc':
          return sorted(meals, key=lambda meal: meal.protein, reverse=True)
       case _:
          return meals

def search_meals(meals: list[Meal], filters: SearchFilters) -> list[Meal]:
    filtered_meals = filter_meals(meals, filters)
    sorted_filtered_meals = sort_meals(filtered_meals, filters.sort_by)
    return sorted_filtered_meals