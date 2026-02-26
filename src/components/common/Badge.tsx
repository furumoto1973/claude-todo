import type { Priority } from '../../types/todo'
import { PRIORITY_LABELS, PRIORITY_COLORS } from '../../constants'

interface BadgeProps {
  priority: Priority
}

export function Badge({ priority }: BadgeProps) {
  return (
    <span
      className={`inline-flex items-center rounded-full px-2 py-0.5 text-xs font-medium text-white ${PRIORITY_COLORS[priority]}`}
    >
      {PRIORITY_LABELS[priority]}
    </span>
  )
}
