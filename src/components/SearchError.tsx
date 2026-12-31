import {CircleAlert} from 'lucide-react'

interface SearchErrorProps {
  message: string
}

export default function SearchError({message}: SearchErrorProps) {
  return (
    <div className="mt-6 flex items-start gap-3 rounded-lg border border-red-200 bg-red-50 p-4">
      <CircleAlert
        className="h-5 w-5 shrink-0 text-red-600"
        aria-hidden="true"
      />

      <div>
        <p className="font-medium text-red-800">Search unsuccessful</p>
        <p className="mt-1 text-sm text-red-700">{message}</p>
      </div>
    </div>
  )
}
