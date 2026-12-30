'use client'

import {useState} from 'react'
import LocationInput from '@/components/LocationInput'
import QuickSearch from '@/components/QuickSearch'
import SearchForm from '@/components/SearchForm'
import SearchResults from '@/components/SearchResults'
import type {Meal} from '@/types/meal'
import type {SearchFilters} from '@/types/search'
import {searchMeals} from '@/services/mealService'

export default function MealSearch() {
  const [results, setResults] = useState<Meal[] | null>(null)
  const [location, setLocation] = useState('')

  async function handleSearch(filters: SearchFilters): Promise<void> {
    const searchOptions: SearchFilters = {
      ...filters,
      location: location.trim() || undefined
    }

    try {
      const meals = await searchMeals(searchOptions)
      setResults(meals)
    } catch (error) {
      console.error('Meal search failed:', error)
    }
  }

  return (
    <div className="mt-8 w-full max-w-lg">
      <p className="mb-4 text-sm text-gray-500">
        Preview version: Search results use sample data. Location-based search
        is not yet available.
      </p>

      <LocationInput value={location} onChange={setLocation} />

      <QuickSearch onSearch={handleSearch} />

      <div className="my-6 flex items-center gap-4">
        <div className="flex-1 border-t border-gray-200" />

        <span className="text-sm text-gray-500">Or customize your search</span>

        <div className="flex-1 border-t border-gray-200" />
      </div>

      <SearchForm onSearch={handleSearch} />

      <div role="status" className="sr-only">
        {results !== null &&
          `${results.length} ${results.length === 1 ? 'meal' : 'meals'} found`}
      </div>

      {results !== null && <SearchResults meals={results} />}
    </div>
  )
}
