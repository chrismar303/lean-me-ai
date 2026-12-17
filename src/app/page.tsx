import MealSearch from '@/components/MealSearch'

export default function Home() {
  return (
    <main className="flex-1 bg-white text-gray-900 flex flex-col items-center justify-center px-6 py-12">
      <h1 className="text-4xl font-bold text-green-600">LeanMe AI</h1>

      <p className="mt-4 text-lg text-gray-600">
        Find food that fits your goals
      </p>

      <MealSearch />
    </main>
  )
}
