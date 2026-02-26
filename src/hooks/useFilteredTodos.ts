import { useMemo, useState, useEffect, useRef } from 'react'
import { DEFAULT_FILTER_STATE } from '../constants'
import type { Todo, FilterState } from '../types/todo'

export function useFilteredTodos(todos: Todo[]) {
  const [filters, setFilters] = useState<FilterState>(DEFAULT_FILTER_STATE)
  const [debouncedQuery, setDebouncedQuery] = useState(filters.searchQuery)
  const timerRef = useRef<ReturnType<typeof setTimeout>>(null)

  useEffect(() => {
    if (timerRef.current) clearTimeout(timerRef.current)
    timerRef.current = setTimeout(() => {
      setDebouncedQuery(filters.searchQuery)
    }, 300)
    return () => {
      if (timerRef.current) clearTimeout(timerRef.current)
    }
  }, [filters.searchQuery])

  const filteredTodos = useMemo(() => {
    let result = todos

    if (filters.status !== 'all') {
      result = result.filter((t) => t.status === filters.status)
    }

    if (filters.priority !== 'all') {
      result = result.filter((t) => t.priority === filters.priority)
    }

    if (filters.category) {
      result = result.filter((t) => t.category === filters.category)
    }

    if (debouncedQuery) {
      const query = debouncedQuery.toLowerCase()
      result = result.filter(
        (t) =>
          t.title.toLowerCase().includes(query) ||
          t.category.toLowerCase().includes(query)
      )
    }

    return result.sort((a, b) => {
      // Active first, then completed
      if (a.status !== b.status) {
        return a.status === 'active' ? -1 : 1
      }
      // Within same status, sort by priority
      const priorityOrder = { high: 0, medium: 1, low: 2 }
      if (priorityOrder[a.priority] !== priorityOrder[b.priority]) {
        return priorityOrder[a.priority] - priorityOrder[b.priority]
      }
      // Then by creation date (newest first)
      return new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()
    })
  }, [todos, filters.status, filters.priority, filters.category, debouncedQuery])

  const setFilter = <K extends keyof FilterState>(key: K, value: FilterState[K]) => {
    setFilters((prev) => ({ ...prev, [key]: value }))
  }

  const resetFilters = () => {
    setFilters(DEFAULT_FILTER_STATE)
  }

  return { filters, filteredTodos, setFilter, resetFilters }
}
