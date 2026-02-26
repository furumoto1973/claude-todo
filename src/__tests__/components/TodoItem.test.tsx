import { describe, it, expect, vi } from 'vitest'
import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { TodoItem } from '../../components/todo/TodoItem'
import type { Todo } from '../../types/todo'

function makeTodo(overrides: Partial<Todo> = {}): Todo {
  return {
    id: 'test-id',
    title: 'テストタスク',
    priority: 'medium',
    category: '仕事',
    dueDate: null,
    status: 'active',
    createdAt: '2025-06-01T00:00:00.000Z',
    completedAt: null,
    ...overrides,
  }
}

describe('TodoItem', () => {
  it('タスクのタイトル、優先度バッジ、カテゴリを表示する', () => {
    render(
      <TodoItem
        todo={makeTodo()}
        onToggle={vi.fn()}
        onEdit={vi.fn()}
        onDelete={vi.fn()}
      />
    )

    expect(screen.getByText('テストタスク')).toBeInTheDocument()
    expect(screen.getByText('中')).toBeInTheDocument()
    expect(screen.getByText('仕事')).toBeInTheDocument()
  })

  it('チェックボックスをクリックするとonToggleが呼ばれる', async () => {
    const user = userEvent.setup()
    const onToggle = vi.fn()

    render(
      <TodoItem
        todo={makeTodo()}
        onToggle={onToggle}
        onEdit={vi.fn()}
        onDelete={vi.fn()}
      />
    )

    await user.click(screen.getByRole('checkbox'))
    expect(onToggle).toHaveBeenCalledWith('test-id')
  })

  it('完了タスクはチェック済みで取り消し線が付く', () => {
    render(
      <TodoItem
        todo={makeTodo({ status: 'completed', completedAt: '2025-06-02T00:00:00.000Z' })}
        onToggle={vi.fn()}
        onEdit={vi.fn()}
        onDelete={vi.fn()}
      />
    )

    expect(screen.getByRole('checkbox')).toBeChecked()
    expect(screen.getByText('テストタスク')).toHaveClass('line-through')
  })

  it('期限日を表示する', () => {
    render(
      <TodoItem
        todo={makeTodo({ dueDate: '2025-12-25' })}
        onToggle={vi.fn()}
        onEdit={vi.fn()}
        onDelete={vi.fn()}
      />
    )

    expect(screen.getByText(/12月25日/)).toBeInTheDocument()
  })

  it('編集ボタンをクリックするとonEditが呼ばれる', async () => {
    const user = userEvent.setup()
    const onEdit = vi.fn()
    const todo = makeTodo()

    render(
      <TodoItem
        todo={todo}
        onToggle={vi.fn()}
        onEdit={onEdit}
        onDelete={vi.fn()}
      />
    )

    await user.click(screen.getByRole('button', { name: '編集' }))
    expect(onEdit).toHaveBeenCalledWith(todo)
  })
})
