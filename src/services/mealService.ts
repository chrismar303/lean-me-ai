import type {Meal} from '@/types/meal'
import type {SearchFilters} from '@/types/search'

const API_URL = process.env.NEXT_PUBLIC_API_URL

export async function searchMeals(
  filters: SearchFilters,
  signal?: AbortSignal
): Promise<Meal[]> {
  if (!API_URL) throw new Error('Backend API URL is not configured.')

  const response = await fetch(`${API_URL}/meals/search`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json'
    },
    body: JSON.stringify(filters),
    signal
  })

  if (!response.ok) throw new Error(`Meal search failed: ${response.status}`)

  return response.json()
}
