'use client'

import {useState, useRef, useEffect} from 'react'
import LocationInput from '@/components/LocationInput'
import QuickSearch from '@/components/QuickSearch'
import SearchForm from '@/components/SearchForm'
import SearchResults from '@/components/SearchResults'
import SearchLoading from '@/components/SearchLoading'
import SearchError from '@/components/SearchError'
import type {SearchFilters} from '@/types/search'
import type {SearchState} from '@/types/searchState'
import {searchMeals} from '@/services/mealService'

export default function MealSearch() {
  const [searchState, setSearchState] = useState<SearchState>({
    status: 'idle'
  })
  const [location, setLocation] = useState('')
  const abortControllerRef = useRef<AbortController | null>(null)

  useEffect(() => {
    return () => {
      abortControllerRef.current?.abort()
    }
  }, [])

  async function handleSearch(filters: SearchFilters): Promise<void> {
    const searchOptions: SearchFilters = {
      ...filters,
      location: location.trim() || undefined
    }

    abortControllerRef.current?.abort() // cancel any preexisting request
    const controller = new AbortController()
    abortControllerRef.current = controller

    setSearchState({status: 'loading'})

    try {
      const meals = await searchMeals(searchOptions, controller.signal)

      if (controller.signal.aborted) return

      setSearchState({status: 'success', meals})
    } catch (error) {
      if (controller.signal.aborted) return

      console.error('Meal search failed:', error)
      setSearchState({
        status: 'error',
        message: 'Unable to find meals. Please try again.'
      })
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
        {searchState.status === 'loading' && 'Finding meals...'}

        {searchState.status === 'success' &&
          `${searchState.meals.length} ${searchState.meals.length === 1 ? 'meal' : 'meals'} found`}

        {searchState.status === 'error' && searchState.message}
      </div>

      {searchState.status === 'loading' && <SearchLoading />}

      {searchState.status === 'error' && (
        <SearchError message={searchState.message} />
      )}

      {searchState.status === 'success' && (
        <SearchResults meals={searchState.meals} />
      )}
    </div>
  )
}
