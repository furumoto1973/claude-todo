import { describe, it, expect, beforeEach } from 'vitest'
import { render, screen, within } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import App from '../../App'

// jsdom doesn't support HTMLDialogElement.showModal()
beforeEach(() => {
  HTMLDialogElement.prototype.showModal = function () {
    this.setAttribute('open', '')
  }
  HTMLDialogElement.prototype.close = function () {
    this.removeAttribute('open')
    this.dispatchEvent(new Event('close'))
  }
})

describe('TODOアプリ 統合テスト', () => {
  beforeEach(() => {
    localStorage.clear()
  })

  it('タスクの追加→完了→フィルタの一連フローが動作する', async () => {
    const user = userEvent.setup()
    render(<App />)

    // --- 追加 ---
    const input = screen.getByPlaceholderText('新しいタスクを入力...')
    await user.type(input, 'テストタスク1')
    await user.click(screen.getByRole('button', { name: '追加' }))

    expect(screen.getByText('テストタスク1')).toBeInTheDocument()
    expect(screen.getByText('1件のタスク')).toBeInTheDocument()

    // 2つ目のタスクを追加
    await user.type(input, 'テストタスク2')
    await user.click(screen.getByRole('button', { name: '追加' }))

    expect(screen.getByText('テストタスク2')).toBeInTheDocument()
    expect(screen.getByText('2件のタスク')).toBeInTheDocument()

    // --- 完了 ---
    const checkboxes = screen.getAllByRole('checkbox')
    await user.click(checkboxes[0])

    // --- フィルタ ---
    const statusFilter = screen.getByLabelText('状態')
    await user.selectOptions(statusFilter, 'active')

    // 未完了タスクのみ表示
    expect(screen.getByText(/1件のタスク/)).toBeInTheDocument()

    // フィルタをリセット
    await user.selectOptions(statusFilter, 'all')
    expect(screen.getByText('2件のタスク')).toBeInTheDocument()
  })

  it('確認ダイアログでタスクを削除できる', async () => {
    const user = userEvent.setup()
    render(<App />)

    // タスクを追加
    const input = screen.getByPlaceholderText('新しいタスクを入力...')
    await user.type(input, '削除テスト')
    await user.click(screen.getByRole('button', { name: '追加' }))
    expect(screen.getByText('削除テスト')).toBeInTheDocument()

    // 削除ボタンをクリック
    await user.click(screen.getByRole('button', { name: '削除' }))

    // 確認ダイアログが表示される
    expect(screen.getByText(/削除してもよろしいですか/)).toBeInTheDocument()

    // ダイアログ内の削除ボタンをクリック（ダイアログ要素内から検索）
    const dialog = screen.getByRole('dialog')
    const confirmDeleteBtn = within(dialog).getByRole('button', { name: '削除' })
    await user.click(confirmDeleteBtn)

    // タスクが削除された
    expect(screen.queryByText('削除テスト')).not.toBeInTheDocument()
    expect(screen.getByText('タスクがありません')).toBeInTheDocument()
  })

  it('詳細オプション付きでタスクを追加できる', async () => {
    const user = userEvent.setup()
    render(<App />)

    // 詳細オプションを展開
    await user.click(screen.getByRole('button', { name: '詳細オプション' }))

    // タスクを追加 - フォーム内の要素をidで特定
    await user.type(screen.getByPlaceholderText('新しいタスクを入力...'), '重要なタスク')
    await user.selectOptions(document.getElementById('priority')!, 'high')
    await user.type(document.getElementById('category')!, '仕事')
    await user.click(screen.getByRole('button', { name: '追加' }))

    expect(screen.getByText('重要なタスク')).toBeInTheDocument()
    // 優先度バッジの「高」がタスクアイテム内に表示される
    const taskList = screen.getByRole('list', { name: 'タスク一覧' })
    expect(within(taskList).getByText('高')).toBeInTheDocument()
    expect(within(taskList).getByText('仕事')).toBeInTheDocument()
  })

  it('検索でタスクをフィルタリングできる', async () => {
    const user = userEvent.setup()
    render(<App />)

    const input = screen.getByPlaceholderText('新しいタスクを入力...')

    // 2つのタスクを追加
    await user.type(input, '買い物リスト')
    await user.click(screen.getByRole('button', { name: '追加' }))
    await user.type(input, '仕事のメール')
    await user.click(screen.getByRole('button', { name: '追加' }))

    expect(screen.getByText('2件のタスク')).toBeInTheDocument()

    // 検索
    const searchInput = screen.getByPlaceholderText('タスクを検索...')
    await user.type(searchInput, '買い物')

    // デバウンスを待つ
    await new Promise((resolve) => setTimeout(resolve, 350))

    expect(screen.getByText(/1件のタスク/)).toBeInTheDocument()
    expect(screen.getByText('買い物リスト')).toBeInTheDocument()
  })
})
