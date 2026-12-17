'use client'

import QuickSearch from '@/components/QuickSearch'
import SearchForm from '@/components/SearchForm'
import type {SearchFilters} from '@/types/search'

export default function MealSearch() {
  function handleSearch(filters: SearchFilters): void {
    console.log('Search Filters', filters)
    // TODO replace with backend api request
  }

  return (
    <div className="mt-8 w-full max-w-lg">
      <QuickSearch onSearch={handleSearch} />

      <div className="my-6 flex items-center gap-4">
        <div className="flex-1 border-t border-gray-200" />

        <span className="text-sm text-gray-500">Or customize your search</span>

        <div className="flex-1 border-t border-gray-200" />
      </div>

      <SearchForm onSearch={handleSearch} />
    </div>
  )
}
