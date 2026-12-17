'use client'

import {useState} from 'react'
import QuickSearch from '@/components/QuickSearch'
import SearchForm from '@/components/SearchForm'
import type {SearchFilters} from '@/types/search'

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
    <div className="mb-6 w-full max-w-lg">
      <div className="mb-6">
        <label
          htmlFor="location"
          className="block text-sm font-medium text-gray-700">
          Your location
        </label>
        <input
          type="text"
          name="location"
          id="location"
          placeholder="Enter your city or Zipcode"
          value={location}
          onChange={e => setLocation(e.target.value)}
          className="mt-2 w-full rounded-lg border border-gray-300 p-3 text-gray-900"
        />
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
