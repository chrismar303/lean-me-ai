import type {Meal} from '@/types/meal'
import type {MealSortOption} from '@/types/search'

export function sortMeals(meals: Meal[], sortBy?: MealSortOption): Meal[] {
  switch (sortBy) {
    case 'calories-asc':
      return meals.toSorted((a, b) => a.calories - b.calories)
    case 'protein-desc':
      return meals.toSorted((a, b) => b.protein - a.protein)
    default:
      return meals
  }
}
