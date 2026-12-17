'use client'

import {useState} from 'react'
import type {SubmitEvent} from 'react'

export default function SearchForm() {
  const [location, setLocation] = useState('')
  const [calories, setCalories] = useState('')
  const [protein, setProtein] = useState('')

  function handleSubmit(e: SubmitEvent<HTMLFormElement>) {
    e.preventDefault()

    const searchRequest = {
      location: location.trim(),
      calories: Number(calories),
      protein: Number(protein)
    }
    // TODO: send request to backend
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="w-full max-w-lg space-y-4 rounded-2xl border border-gray-200 bg-white p-6 shadow-sm">
      <div>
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

      <div className="grid grid-cols-2 gap-4">
        <div>
          <label
            htmlFor="calories"
            className="block text-sm font-medium text-gray-700">
            Maximum calories
          </label>
          <input
            type="number"
            min={1}
            name="calories"
            id="calories"
            placeholder="500"
            value={calories}
            onChange={e => setCalories(e.target.value)}
            className="mt-2 w-full rounded-lg border border-gray-300 p-3 text-gray-900"
          />
        </div>

        <div>
          <label
            htmlFor="protein"
            className="block text-sm font-medium text-gray-700">
            Minimum protein (g)
          </label>
          <input
            type="number"
            min={0}
            name="protein"
            id="protein"
            placeholder="32"
            value={protein}
            onChange={e => setProtein(e.target.value)}
            className="mt-2 w-full rounded-lg border border-gray-300 p-3 text-gray-900"
          />
        </div>
      </div>

      <button
        type="submit"
        className="w-full rounded-lg bg-green-600 p-3 font-semibold text-white hover:bg-green-700 hover:cursor-pointer">
        Find meals
      </button>
    </form>
  )
}
