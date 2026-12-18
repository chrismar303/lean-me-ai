import {Flame, Dumbbell, Leaf} from 'lucide-react'
import type {Meal} from '@/types/meal'

interface MealCardProps {
  meal: Meal
}

export default function MealCard({meal}: MealCardProps) {
  return (
    <article className="rounded-2xl border border-gray-200 bg-white p-4 shadow-sm">
      <h3 className="text-lg font-semibold text-gray-900">{meal.name}</h3>

      <p className="mt-1 text-sm text-gray-500">{meal.restaurant}</p>

      <div className="mt-4 grid grid-cols-2 gap-3">
        <div className="rounded-lg bg-orange-50 p-3">
          <div className="flex items-center gap-2 text-orange-600">
            <Flame className="h-4 w-4" aria-hidden="true" />
            <span className="text-sm">Calories</span>
          </div>

          <p className="mt-1 font-semibold text-orange-700">
            {meal.calories} kcal
          </p>
        </div>

        <div className="rounded-lg bg-blue-50 p-3">
          <div className="flex items-center gap-2 text-blue-600">
            <Dumbbell className="h-4 w-4" aria-hidden="true" />
            <span className="text-sm">Protein</span>
          </div>

          <p className="mt-1 font-semibold text-blue-700">{meal.protein} g</p>
        </div>
      </div>

      {meal.vegetarian && (
        <div className="mt-3 flex items-center gap-2 text-green-700">
          <Leaf className="h-4 w-4" aria-hidden="true" />
          <span className="text-sm font-medium">Vegetarian</span>
        </div>
      )}
    </article>
  )
}
