import type {LucideIcon} from 'lucide-react'

interface QuickSearchButtonProps {
  label: string
  icon: LucideIcon
  iconClassName: string
  hoverClassName: string
  onClick: () => void
}

export default function QuickSearchButton({
  label,
  icon: Icon,
  iconClassName,
  hoverClassName,
  onClick
}: QuickSearchButtonProps) {
  return (
    <button
      type="button"
      onClick={onClick}
      className={`w-full h-full flex flex-col items-center gap-3 rounded-xl border border-gray-200 bg-white px-2 py-4 sm:px-4 transition-colors hover:cursor-pointer ${hoverClassName}`}>
      <Icon aria-hidden="true" className={`h-7 w-7 ${iconClassName}`} />
      <span className="text-sm font-medium">{label}</span>
    </button>
  )
}
