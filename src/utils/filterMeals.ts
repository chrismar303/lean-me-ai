import type {Meal} from '@/types/meal'
import type {SearchFilters} from '@/types/search'

export function filterMeals(meals: Meal[], filters: SearchFilters): Meal[] {
  return meals.filter(meal => {
    const matchesCalories =
      filters.maxCalories === undefined || meal.calories <= filters.maxCalories

    const matchesProtein =
      filters.minProtein === undefined || meal.protein >= filters.minProtein

    const matchesVegetarian = !filters.vegetarian || meal.vegetarian

    return matchesCalories && matchesProtein && matchesVegetarian
  })
}
