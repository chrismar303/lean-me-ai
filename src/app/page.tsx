import QuickSearch from '@/components/QuickSearch'
import SearchForm from '@/components/SearchForm'

export default function Home() {
  return (
    <main className="flex-1 bg-white text-gray-900 flex flex-col items-center justify-center px-6">
      <h1 className="text-5xl font-bold text-green-600">LeanMe AI</h1>

      <p className="mt-4 text-xl text-gray-600">
        Find food that fits your goals
      </p>

      <div className="mt-8  w-full max-w-lg">
        <QuickSearch />

        <div className="my-6 flex items-center gap-4">
          <div className="flex-1 border-t border-gray-200" />

          <span className="text-sm text-gray-500">
            Or customize your search
          </span>

          <div className="flex-1 border-t border-gray-200" />
        </div>

        <div className="mt-8 flex w-full justify-center">
          <SearchForm />
        </div>
      </div>
    </main>
  )
}
