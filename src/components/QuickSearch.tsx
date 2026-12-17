import {Flame, Dumbbell, Leaf} from 'lucide-react'
import QuickSearchButton from '@/components/QuickSearchButton'

const quickSearchOptions = [
  {
    id: 'low-calorie',
    label: 'Low Calories',
    icon: Flame,
    iconClassName: 'text-orange-500',
    hoverClassName: 'hover:border-orange-400 hover:bg-orange-50'
  },
  {
    id: 'high-protein',
    label: 'High Protein',
    icon: Dumbbell,
    iconClassName: 'text-blue-600',
    hoverClassName: 'hover:border-blue-400 hover:bg-blue-50'
  },
  {
    id: 'vegetarian',
    label: 'Vegetarian',
    icon: Leaf,
    iconClassName: 'text-green-600',
    hoverClassName: 'hover:border-green-400 hover:bg-green-50'
  }
]

export default function QuickSearch() {
  return (
    <section className="w-full max-w-lg">
      <h2 className="mb-3 text-lg font-semibold text-gray-900">Quick Search</h2>

      <ul className="flex gap-4">
        {quickSearchOptions.map(option => (
          <li key={option.id} className="flex-1">
            <QuickSearchButton
              label={option.label}
              icon={option.icon}
              iconClassName={option.iconClassName}
              hoverClassName={option.hoverClassName}
            />
          </li>
        ))}
      </ul>
    </section>
  )
}
