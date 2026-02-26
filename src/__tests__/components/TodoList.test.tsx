import { describe, it, expect, vi } from 'vitest'
import { render, screen } from '@testing-library/react'
import { TodoList } from '../../components/todo/TodoList'
import type { Todo } from '../../types/todo'

function makeTodo(overrides: Partial<Todo> = {}): Todo {
  return {
    id: crypto.randomUUID(),
    title: 'テスト',
    priority: 'medium',
    category: '',
    dueDate: null,
    status: 'active',
    createdAt: new Date().toISOString(),
    completedAt: null,
    ...overrides,
  }
}

describe('TodoList', () => {
  it('空の場合はEmptyStateを表示する', () => {
    render(<TodoList todos={[]} onToggle={vi.fn()} onEdit={vi.fn()} onDelete={vi.fn()} />)
    expect(screen.getByText('タスクがありません')).toBeInTheDocument()
  })

  it('TODOのリストを表示する', () => {
    const todos = [
      makeTodo({ title: 'タスク1' }),
      makeTodo({ title: 'タスク2' }),
      makeTodo({ title: 'タスク3' }),
    ]

    render(<TodoList todos={todos} onToggle={vi.fn()} onEdit={vi.fn()} onDelete={vi.fn()} />)

    expect(screen.getByText('タスク1')).toBeInTheDocument()
    expect(screen.getByText('タスク2')).toBeInTheDocument()
    expect(screen.getByText('タスク3')).toBeInTheDocument()
  })
})
