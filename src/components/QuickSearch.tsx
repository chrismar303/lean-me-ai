import {Flame, Dumbbell, Leaf} from 'lucide-react'
import QuickSearchButton from '@/components/QuickSearchButton'
import type {SearchFilters} from '@/types/search'
import type {LucideIcon} from 'lucide-react'

interface QuickSearchProps {
  onSearch: (filters: SearchFilters) => void
}

interface QuickSearchOption {
  id: string
  label: string
  icon: LucideIcon
  iconClassName: string
  hoverClassName: string
  filters: SearchFilters
}

const quickSearchOptions: QuickSearchOption[] = [
  {
    id: 'low-calorie',
    label: 'Low Calories',
    icon: Flame,
    iconClassName: 'text-orange-500',
    hoverClassName: 'hover:border-orange-400 hover:bg-orange-50',
    filters: {
      maxCalories: 400,
      sortBy: 'calories-asc'
    }
  },
  {
    id: 'high-protein',
    label: 'High Protein',
    icon: Dumbbell,
    iconClassName: 'text-blue-600',
    hoverClassName: 'hover:border-blue-400 hover:bg-blue-50',
    filters: {
      minProtein: 32,
      sortBy: 'protein-desc'
    }
  },
  {
    id: 'vegetarian',
    label: 'Vegetarian',
    icon: Leaf,
    iconClassName: 'text-green-600',
    hoverClassName: 'hover:border-green-400 hover:bg-green-50',
    filters: {
      vegetarian: true
    }
  }
]

export default function QuickSearch({onSearch}: QuickSearchProps) {
  return (
    <section className="w-full max-w-lg">
      <h2 className="mb-3 text-lg font-semibold text-gray-900">Quick Search</h2>

      <ul className="flex gap-2 sm:gap-4">
        {quickSearchOptions.map(option => (
          <li key={option.id} className="min-w-0 flex-1">
            <QuickSearchButton
              label={option.label}
              icon={option.icon}
              iconClassName={option.iconClassName}
              hoverClassName={option.hoverClassName}
              onClick={() => onSearch(option.filters)}
            />
          </li>
        ))}
      </ul>
    </section>
  )
}
