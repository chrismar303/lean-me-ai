import Link from 'next/link'
export default function Navbar() {
  return (
    <header className="w-full border-b border-gray-200 bg-white">
      <nav className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4">
        <Link href="/" className="text-2xl font-bold text-green-600">
          LeanMe AI
        </Link>

        <div className="flex items-center gap-6 text-sm font-medium text-gray-600">
          <Link href="/">Home</Link>
          <Link href="/search">Explore</Link>
        </div>
      </nav>
    </header>
  )
}
