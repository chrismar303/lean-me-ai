'use client'

import {useState} from 'react'
import LocationInput from '@/components/LocationInput'
import QuickSearch from '@/components/QuickSearch'
import SearchForm from '@/components/SearchForm'
import SearchResults from '@/components/SearchResults'
import type {Meal} from '@/types/meal'
import type {SearchFilters} from '@/types/search'
import {sortMeals} from '@/utils/sortMeals'
import {filterMeals} from '@/utils/filterMeals'
import {sampleMeals} from '@/data/sampleMeals' // TODO can be removed after backend connected

export default function MealSearch() {
  const [results, setResults] = useState<Meal[] | null>(null)
  const [location, setLocation] = useState('')

  function handleSearch(filters: SearchFilters): void {
    const searchRequest: SearchFilters = {
      ...filters,
      location: location.trim() || undefined
    }

    console.log('Search Filters', searchRequest)
    // TODO replace with backend api request

    const matchingMeals = filterMeals(sampleMeals, searchRequest)
    const sortedMeals = sortMeals(matchingMeals, searchRequest.sortBy)
    setResults(sortedMeals)
  }

  return (
    <div className="mt-8 w-full max-w-lg">
      <LocationInput value={location} onChange={setLocation} />

      <QuickSearch onSearch={handleSearch} />

      <div className="my-6 flex items-center gap-4">
        <div className="flex-1 border-t border-gray-200" />

        <span className="text-sm text-gray-500">Or customize your search</span>

        <div className="flex-1 border-t border-gray-200" />
      </div>

      <SearchForm onSearch={handleSearch} />

      {results !== null && <SearchResults meals={results} />}
    </div>
  )
}
