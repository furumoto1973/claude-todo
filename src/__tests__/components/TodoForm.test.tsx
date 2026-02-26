import { describe, it, expect, vi } from 'vitest'
import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { TodoForm } from '../../components/todo/TodoForm'

describe('TodoForm', () => {
  it('入力フィールドと追加ボタンを表示する', () => {
    render(<TodoForm onAdd={vi.fn()} categories={[]} />)

    expect(screen.getByPlaceholderText('新しいタスクを入力...')).toBeInTheDocument()
    expect(screen.getByRole('button', { name: '追加' })).toBeInTheDocument()
  })

  it('空のタイトルでは追加ボタンが無効になる', () => {
    render(<TodoForm onAdd={vi.fn()} categories={[]} />)

    expect(screen.getByRole('button', { name: '追加' })).toBeDisabled()
  })

  it('タイトル入力後に追加ボタンが有効になる', async () => {
    const user = userEvent.setup()
    render(<TodoForm onAdd={vi.fn()} categories={[]} />)

    await user.type(screen.getByPlaceholderText('新しいタスクを入力...'), 'テスト')
    expect(screen.getByRole('button', { name: '追加' })).toBeEnabled()
  })

  it('フォーム送信時にonAddが呼ばれ、入力がクリアされる', async () => {
    const user = userEvent.setup()
    const onAdd = vi.fn()
    render(<TodoForm onAdd={onAdd} categories={[]} />)

    await user.type(screen.getByPlaceholderText('新しいタスクを入力...'), 'テストタスク')
    await user.click(screen.getByRole('button', { name: '追加' }))

    expect(onAdd).toHaveBeenCalledWith({
      title: 'テストタスク',
      priority: 'medium',
      category: '',
      dueDate: null,
    })

    expect(screen.getByPlaceholderText('新しいタスクを入力...')).toHaveValue('')
  })

  it('詳細オプションを展開して優先度とカテゴリを指定できる', async () => {
    const user = userEvent.setup()
    const onAdd = vi.fn()
    render(<TodoForm onAdd={onAdd} categories={['既存カテゴリ']} />)

    await user.click(screen.getByRole('button', { name: '詳細オプション' }))

    expect(screen.getByLabelText('優先度')).toBeInTheDocument()
    expect(screen.getByLabelText('カテゴリ')).toBeInTheDocument()
    expect(screen.getByLabelText('期限')).toBeInTheDocument()

    await user.type(screen.getByPlaceholderText('新しいタスクを入力...'), '詳細タスク')
    await user.selectOptions(screen.getByLabelText('優先度'), 'high')
    await user.type(screen.getByLabelText('カテゴリ'), '仕事')

    await user.click(screen.getByRole('button', { name: '追加' }))

    expect(onAdd).toHaveBeenCalledWith({
      title: '詳細タスク',
      priority: 'high',
      category: '仕事',
      dueDate: null,
    })
  })

  it('空白のみのタイトルでは送信されない', async () => {
    const user = userEvent.setup()
    const onAdd = vi.fn()
    render(<TodoForm onAdd={onAdd} categories={[]} />)

    await user.type(screen.getByPlaceholderText('新しいタスクを入力...'), '   ')
    await user.click(screen.getByRole('button', { name: '追加' }))

    expect(onAdd).not.toHaveBeenCalled()
  })
})
