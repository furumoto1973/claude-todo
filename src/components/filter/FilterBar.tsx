import type { FilterState, Priority } from '../../types/todo'
import { Button } from '../common/Button'

interface FilterBarProps {
  filters: FilterState
  categories: string[]
  onFilterChange: <K extends keyof FilterState>(key: K, value: FilterState[K]) => void
  onReset: () => void
}

export function FilterBar({ filters, categories, onFilterChange, onReset }: FilterBarProps) {
  const hasActiveFilters =
    filters.status !== 'all' || filters.priority !== 'all' || filters.category !== ''

  return (
    <div className="flex flex-wrap items-center gap-3">
      <div className="flex items-center gap-1.5">
        <label htmlFor="filter-status" className="text-xs font-medium text-gray-500">
          状態
        </label>
        <select
          id="filter-status"
          value={filters.status}
          onChange={(e) => onFilterChange('status', e.target.value as FilterState['status'])}
          className="rounded-md border border-gray-300 px-2 py-1.5 text-sm focus:border-indigo-500 focus:outline-none focus:ring-1 focus:ring-indigo-500"
        >
          <option value="all">すべて</option>
          <option value="active">未完了</option>
          <option value="completed">完了</option>
        </select>
      </div>

      <div className="flex items-center gap-1.5">
        <label htmlFor="filter-priority" className="text-xs font-medium text-gray-500">
          優先度
        </label>
        <select
          id="filter-priority"
          value={filters.priority}
          onChange={(e) => onFilterChange('priority', e.target.value as 'all' | Priority)}
          className="rounded-md border border-gray-300 px-2 py-1.5 text-sm focus:border-indigo-500 focus:outline-none focus:ring-1 focus:ring-indigo-500"
        >
          <option value="all">すべて</option>
          <option value="high">高</option>
          <option value="medium">中</option>
          <option value="low">低</option>
        </select>
      </div>

      {categories.length > 0 && (
        <div className="flex items-center gap-1.5">
          <label htmlFor="filter-category" className="text-xs font-medium text-gray-500">
            カテゴリ
          </label>
          <select
            id="filter-category"
            value={filters.category}
            onChange={(e) => onFilterChange('category', e.target.value)}
            className="rounded-md border border-gray-300 px-2 py-1.5 text-sm focus:border-indigo-500 focus:outline-none focus:ring-1 focus:ring-indigo-500"
          >
            <option value="">すべて</option>
            {categories.map((cat) => (
              <option key={cat} value={cat}>
                {cat}
              </option>
            ))}
          </select>
        </div>
      )}

      {hasActiveFilters && (
        <Button variant="ghost" onClick={onReset} className="text-xs">
          フィルタをリセット
        </Button>
      )}
    </div>
  )
}
