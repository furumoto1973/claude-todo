import { describe, it, expect, beforeEach } from 'vitest'
import { renderHook, act } from '@testing-library/react'
import { useTodos } from '../../hooks/useTodos'

describe('useTodos', () => {
  beforeEach(() => {
    localStorage.clear()
  })

  it('初期状態は空の配列', () => {
    const { result } = renderHook(() => useTodos())
    expect(result.current.todos).toEqual([])
  })

  it('タスクを追加できる', () => {
    const { result } = renderHook(() => useTodos())

    act(() => {
      result.current.addTodo({
        title: 'テストタスク',
        priority: 'high',
        category: '仕事',
        dueDate: '2025-12-31',
      })
    })

    expect(result.current.todos).toHaveLength(1)
    expect(result.current.todos[0].title).toBe('テストタスク')
    expect(result.current.todos[0].priority).toBe('high')
    expect(result.current.todos[0].category).toBe('仕事')
    expect(result.current.todos[0].dueDate).toBe('2025-12-31')
    expect(result.current.todos[0].status).toBe('active')
    expect(result.current.todos[0].completedAt).toBeNull()
    expect(result.current.todos[0].id).toBeTruthy()
    expect(result.current.todos[0].createdAt).toBeTruthy()
  })

  it('タスクの完了/未完了を切り替えできる', () => {
    const { result } = renderHook(() => useTodos())

    act(() => {
      result.current.addTodo({ title: 'タスク', priority: 'medium', category: '', dueDate: null })
    })

    const id = result.current.todos[0].id

    act(() => {
      result.current.toggleTodo(id)
    })

    expect(result.current.todos[0].status).toBe('completed')
    expect(result.current.todos[0].completedAt).toBeTruthy()

    act(() => {
      result.current.toggleTodo(id)
    })

    expect(result.current.todos[0].status).toBe('active')
    expect(result.current.todos[0].completedAt).toBeNull()
  })

  it('タスクを更新できる', () => {
    const { result } = renderHook(() => useTodos())

    act(() => {
      result.current.addTodo({ title: '元のタイトル', priority: 'low', category: '個人', dueDate: null })
    })

    const id = result.current.todos[0].id

    act(() => {
      result.current.updateTodo(id, { title: '新しいタイトル', priority: 'high' })
    })

    expect(result.current.todos[0].title).toBe('新しいタイトル')
    expect(result.current.todos[0].priority).toBe('high')
    expect(result.current.todos[0].category).toBe('個人')
  })

  it('タスクを削除できる', () => {
    const { result } = renderHook(() => useTodos())

    act(() => {
      result.current.addTodo({ title: 'タスク1', priority: 'medium', category: '', dueDate: null })
      result.current.addTodo({ title: 'タスク2', priority: 'medium', category: '', dueDate: null })
    })

    expect(result.current.todos).toHaveLength(2)

    const id = result.current.todos[0].id
    act(() => {
      result.current.deleteTodo(id)
    })

    expect(result.current.todos).toHaveLength(1)
    expect(result.current.todos[0].id).not.toBe(id)
  })

  it('カテゴリ一覧を導出できる', () => {
    const { result } = renderHook(() => useTodos())

    act(() => {
      result.current.addTodo({ title: 'タスク1', priority: 'medium', category: '仕事', dueDate: null })
      result.current.addTodo({ title: 'タスク2', priority: 'medium', category: '買い物', dueDate: null })
      result.current.addTodo({ title: 'タスク3', priority: 'medium', category: '仕事', dueDate: null })
    })

    expect(result.current.categories).toEqual(['仕事', '買い物'])
  })

  it('localStorageに永続化される', () => {
    const { result, unmount } = renderHook(() => useTodos())

    act(() => {
      result.current.addTodo({ title: '永続化テスト', priority: 'high', category: '', dueDate: null })
    })

    unmount()

    const { result: result2 } = renderHook(() => useTodos())
    expect(result2.current.todos).toHaveLength(1)
    expect(result2.current.todos[0].title).toBe('永続化テスト')
  })
})
