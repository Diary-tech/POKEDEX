import { TYPE_COLORS, TYPE_LABELS_FR } from '@/lib/pokemon'

interface TypeBadgeProps {
  type: string
}

export function TypeBadge({ type }: TypeBadgeProps) {
  const color = TYPE_COLORS[type] ?? '#6b7280'
  const label = TYPE_LABELS_FR[type] ?? type

  return (
    <span className="type-badge" style={{ backgroundColor: color }}>
      {label}
    </span>
  )
}
