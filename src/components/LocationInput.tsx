import {MapPin} from 'lucide-react'

interface LocationInputProps {
  value: string
  onChange: (value: string) => void
}

export default function LocationInput({value, onChange}: LocationInputProps) {
  return (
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
          value={value}
          onChange={e => onChange(e.target.value)}
          className="w-full rounded-lg border border-gray-300 py-3 pl-10 pr-3 text-gray-900"
        />
      </div>
    </div>
  )
}
