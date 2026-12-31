import {LoaderCircle} from 'lucide-react'
export default function SearchLoading() {
  return (
    <div className="flex flex-col items-center gap-3 py-10">
      <LoaderCircle
        className="h-8 w-8 animate-spin text-green-600 motion-reduce:animate-none"
        aria-hidden="true"
      />

      <p className="text-sm text-gray-500">Finding meals...</p>
    </div>
  )
}
