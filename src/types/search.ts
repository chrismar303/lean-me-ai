export type MealSortOption = 'calories-asc' | 'protein-desc'

export interface SearchFilters {
  location?: string
  maxCalories?: number
  minProtein?: number
  vegetarian?: boolean
  sortBy?: MealSortOption
}
