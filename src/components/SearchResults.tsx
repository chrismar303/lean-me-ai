import MealCard from '@/components/MealCard'
import type {Meal} from '@/types/meal'

interface SearchResultsProps {
  meals: Meal[]
}

export default function SearchResults({meals}: SearchResultsProps) {
  return (
    <section className="mt-8">
      <h2 aria-live="polite" className="text-lg font-semibold text-gray-900">
        {meals.length} {meals.length === 1 ? 'meal' : 'meals'} found
      </h2>

      {meals.length === 0 ? (
        <p className="mt-4 text-sm text-gray-500">
          No matching meals. Try adjusting your search filters.
        </p>
      ) : (
        <ul className="mt-4 space-y-4">
          {meals.map(meal => (
            <li key={meal.id}>
              <MealCard meal={meal} />
            </li>
          ))}
        </ul>
      )}
    </section>
  )
}
