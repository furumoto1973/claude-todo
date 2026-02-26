import { describe, it, expect } from 'vitest'
import { renderHook, act } from '@testing-library/react'
import { useFilteredTodos } from '../../hooks/useFilteredTodos'
import type { Todo } from '../../types/todo'

function makeTodo(overrides: Partial<Todo> = {}): Todo {
  return {
    id: crypto.randomUUID(),
    title: 'テスト',
    priority: 'medium',
    category: '仕事',
    dueDate: null,
    status: 'active',
    createdAt: new Date().toISOString(),
    completedAt: null,
    ...overrides,
  }
}

describe('useFilteredTodos', () => {
  it('初期状態ではすべてのTODOを返す', () => {
    const todos = [makeTodo(), makeTodo()]
    const { result } = renderHook(() => useFilteredTodos(todos))
    expect(result.current.filteredTodos).toHaveLength(2)
  })

  it('ステータスでフィルタリングできる', () => {
    const todos = [
      makeTodo({ status: 'active' }),
      makeTodo({ status: 'completed', completedAt: new Date().toISOString() }),
      makeTodo({ status: 'active' }),
    ]
    const { result } = renderHook(() => useFilteredTodos(todos))

    act(() => {
      result.current.setFilter('status', 'completed')
    })

    expect(result.current.filteredTodos).toHaveLength(1)
    expect(result.current.filteredTodos[0].status).toBe('completed')
  })

  it('優先度でフィルタリングできる', () => {
    const todos = [
      makeTodo({ priority: 'high' }),
      makeTodo({ priority: 'low' }),
      makeTodo({ priority: 'high' }),
    ]
    const { result } = renderHook(() => useFilteredTodos(todos))

    act(() => {
      result.current.setFilter('priority', 'high')
    })

    expect(result.current.filteredTodos).toHaveLength(2)
    expect(result.current.filteredTodos.every((t) => t.priority === 'high')).toBe(true)
  })

  it('カテゴリでフィルタリングできる', () => {
    const todos = [
      makeTodo({ category: '仕事' }),
      makeTodo({ category: '買い物' }),
      makeTodo({ category: '仕事' }),
    ]
    const { result } = renderHook(() => useFilteredTodos(todos))

    act(() => {
      result.current.setFilter('category', '仕事')
    })

    expect(result.current.filteredTodos).toHaveLength(2)
    expect(result.current.filteredTodos.every((t) => t.category === '仕事')).toBe(true)
  })

  it('activeタスクが先に、completedタスクが後にソートされる', () => {
    const todos = [
      makeTodo({ status: 'completed', completedAt: new Date().toISOString(), title: '完了タスク' }),
      makeTodo({ status: 'active', title: '未完了タスク' }),
    ]
    const { result } = renderHook(() => useFilteredTodos(todos))

    expect(result.current.filteredTodos[0].status).toBe('active')
    expect(result.current.filteredTodos[1].status).toBe('completed')
  })

  it('同じステータス内では優先度順にソートされる', () => {
    const todos = [
      makeTodo({ priority: 'low', title: '低' }),
      makeTodo({ priority: 'high', title: '高' }),
      makeTodo({ priority: 'medium', title: '中' }),
    ]
    const { result } = renderHook(() => useFilteredTodos(todos))

    expect(result.current.filteredTodos[0].priority).toBe('high')
    expect(result.current.filteredTodos[1].priority).toBe('medium')
    expect(result.current.filteredTodos[2].priority).toBe('low')
  })

  it('フィルタをリセットできる', () => {
    const todos = [makeTodo({ priority: 'high' }), makeTodo({ priority: 'low' })]
    const { result } = renderHook(() => useFilteredTodos(todos))

    act(() => {
      result.current.setFilter('priority', 'high')
    })
    expect(result.current.filteredTodos).toHaveLength(1)

    act(() => {
      result.current.resetFilters()
    })
    expect(result.current.filteredTodos).toHaveLength(2)
  })
})
