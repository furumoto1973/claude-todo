import type { Priority, FilterState } from '../types/todo'

export const PRIORITY_LABELS: Record<Priority, string> = {
  high: '高',
  medium: '中',
  low: '低',
}

export const PRIORITY_COLORS: Record<Priority, string> = {
  high: 'bg-priority-high',
  medium: 'bg-priority-medium',
  low: 'bg-priority-low',
}

export const PRIORITY_TEXT_COLORS: Record<Priority, string> = {
  high: 'text-priority-high',
  medium: 'text-priority-medium',
  low: 'text-priority-low',
}

export const PRIORITY_BORDER_COLORS: Record<Priority, string> = {
  high: 'border-priority-high',
  medium: 'border-priority-medium',
  low: 'border-priority-low',
}

export const DEFAULT_CATEGORIES = ['仕事', '買い物', '個人', '勉強', 'その他']

export const STORAGE_KEY = 'todo-app-todos'

export const DEFAULT_FILTER_STATE: FilterState = {
  status: 'all',
  priority: 'all',
  category: '',
  searchQuery: '',
}
