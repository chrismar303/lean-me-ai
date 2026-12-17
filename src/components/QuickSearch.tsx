import {Flame, Dumbbell, Leaf} from 'lucide-react'

export default function QuickSearch() {
  return (
    <section className="w-full max-w-lg">
      <h2 className="mb-3 text-lg font-semibold text-gray-900">Quick Search</h2>

      {/* TODO make into component  */}
      <ul className="flex gap-4">
        <li className="flex-1">
          <button
            type="button"
            className="w-full h-full flex flex-col items-center gap-3 rounded-xl border border-gray-200 bg-white p-4 transition-colors hover:border-orange-400 hover:bg-orange-50 hover:cursor-pointer">
            <Flame className="h-7 w-7 text-orange-500" />
            <span className="text-sm font-medium">Low Calories</span>
          </button>
        </li>

        <li className="flex-1">
          <button
            type="button"
            className="w-full h-full flex flex-col items-center gap-3 rounded-xl border border-gray-200 bg-white p-4 transition-colors hover:border-blue-400 hover:bg-blue-50 hover:cursor-pointer">
            <Dumbbell className="h-7 w-7 text-blue-600" />
            <span className="text-sm font-medium">High Protein</span>
          </button>
        </li>

        <li className="flex-1">
          <button
            type="button"
            className="w-full h-full flex flex-col items-center gap-3 rounded-xl border border-gray-200 bg-white p-4 transition-colors hover:border-green-400 hover:bg-green-50 hover:cursor-pointer">
            <Leaf className="h-7 w-7 text-green-600" />
            <span className="text-sm font-medium">Vegetarian</span>
          </button>
        </li>
      </ul>
    </section>
  )
}
