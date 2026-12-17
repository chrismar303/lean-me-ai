export default function SearchForm() {
  return (
    <form className="w-full max-w-lg space-y-4 rounded-2xl border border-gray-200 bg-white p-6 shadow-sm">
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
            className="mt-2 w-full rounded-lg border border-gray-300 p-3 text-gray-900"
          />
        </div>
      </div>

      <button className="w-full rounded-lg bg-green-600 p-3 font-semibold text-white hover:bg-green-700 hover:cursor-pointer">
        Find meals
      </button>
    </form>
  )
}
