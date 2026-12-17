'use client'

import {useState} from 'react'
import QuickSearch from '@/components/QuickSearch'
import SearchForm from '@/components/SearchForm'
import type {SearchFilters} from '@/types/search'
import {MapPin} from 'lucide-react'

export default function MealSearch() {
  const [location, setLocation] = useState('')

  function handleSearch(filters: SearchFilters): void {
    const searchRequest: SearchFilters = {
      ...filters,
      location: location.trim() || undefined
    }

    console.log('Search Filters', searchRequest)
    // TODO replace with backend api request
  }

  return (
    <div className="mt-8 w-full max-w-lg">
      <div className="mb-6 rounded-2xl border border-gray-200 bg-white p-4 shadow-sm">
        <label
          htmlFor="location"
          className="block text-sm font-semibold text-gray-700">
          Your location
        </label>

        <div className="relative mt-2">
          <MapPin
            aria-hidden="true"
            className="pointer-events-none absolute left-3 top-1/2 h-5 w-5 -translate-y-1/2 text-gray-500"
          />
          <input
            type="text"
            name="location"
            id="location"
            placeholder="Enter your city or ZIP code"
            value={location}
            onChange={e => setLocation(e.target.value)}
            className="w-full rounded-lg border border-gray-300 py-3 pl-10 pr-3 text-gray-900"
          />
        </div>
      </div>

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
