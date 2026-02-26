import { useState } from 'react'
import type { Todo } from '../../types/todo'
import { Badge } from '../common/Badge'
import { Button } from '../common/Button'
import { ConfirmDialog } from '../common/ConfirmDialog'
import { formatDate } from '../../utils/date'
import { isOverdue } from '../../utils/date'

interface TodoItemProps {
  todo: Todo
  onToggle: (id: string) => void
  onEdit: (todo: Todo) => void
  onDelete: (id: string) => void
}

export function TodoItem({ todo, onToggle, onEdit, onDelete }: TodoItemProps) {
  const [showConfirm, setShowConfirm] = useState(false)
  const overdue = todo.status === 'active' && isOverdue(todo.dueDate)

  return (
    <>
      <div
        className={`group flex items-start gap-3 rounded-lg border bg-white p-4 shadow-sm transition-all hover:shadow-md ${
          todo.status === 'completed' ? 'border-gray-200 opacity-60' : overdue ? 'border-red-300 bg-red-50' : 'border-gray-200'
        }`}
      >
        <input
          type="checkbox"
          checked={todo.status === 'completed'}
          onChange={() => onToggle(todo.id)}
          className="mt-1 h-4 w-4 rounded border-gray-300 text-indigo-600 focus:ring-indigo-500 cursor-pointer"
          aria-label={`${todo.title}を${todo.status === 'completed' ? '未完了に戻す' : '完了にする'}`}
        />

        <div className="flex-1 min-w-0">
          <div className="flex items-center gap-2 flex-wrap">
            <span
              className={`text-sm font-medium ${
                todo.status === 'completed' ? 'text-gray-400 line-through' : 'text-gray-900'
              }`}
            >
              {todo.title}
            </span>
            <Badge priority={todo.priority} />
            {todo.category && (
              <span className="inline-flex items-center rounded-full bg-gray-100 px-2 py-0.5 text-xs text-gray-600">
                {todo.category}
              </span>
            )}
          </div>

          <div className="mt-1 flex items-center gap-3 text-xs text-gray-400">
            {todo.dueDate && (
              <span className={overdue ? 'font-medium text-red-500' : ''}>
                {overdue ? '期限切れ: ' : '期限: '}
                {formatDate(todo.dueDate + 'T00:00:00')}
              </span>
            )}
            <span>作成: {formatDate(todo.createdAt)}</span>
          </div>
        </div>

        <div className="flex items-center gap-1 opacity-0 transition-opacity group-hover:opacity-100">
          <Button variant="ghost" onClick={() => onEdit(todo)} aria-label="編集">
            <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" strokeWidth="1.5" stroke="currentColor">
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M16.862 4.487l1.687-1.688a1.875 1.875 0 112.652 2.652L10.582 16.07a4.5 4.5 0 01-1.897 1.13L6 18l.8-2.685a4.5 4.5 0 011.13-1.897l8.932-8.931zm0 0L19.5 7.125M18 14v4.75A2.25 2.25 0 0115.75 21H5.25A2.25 2.25 0 013 18.75V8.25A2.25 2.25 0 015.25 6H10"
              />
            </svg>
          </Button>
          <Button variant="ghost" onClick={() => setShowConfirm(true)} aria-label="削除">
            <svg className="h-4 w-4 text-red-400" fill="none" viewBox="0 0 24 24" strokeWidth="1.5" stroke="currentColor">
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M14.74 9l-.346 9m-4.788 0L9.26 9m9.968-3.21c.342.052.682.107 1.022.166m-1.022-.165L18.16 19.673a2.25 2.25 0 01-2.244 2.077H8.084a2.25 2.25 0 01-2.244-2.077L4.772 5.79m14.456 0a48.108 48.108 0 00-3.478-.397m-12 .562c.34-.059.68-.114 1.022-.165m0 0a48.11 48.11 0 013.478-.397m7.5 0v-.916c0-1.18-.91-2.164-2.09-2.201a51.964 51.964 0 00-3.32 0c-1.18.037-2.09 1.022-2.09 2.201v.916m7.5 0a48.667 48.667 0 00-7.5 0"
              />
            </svg>
          </Button>
        </div>
      </div>

      <ConfirmDialog
        isOpen={showConfirm}
        onClose={() => setShowConfirm(false)}
        onConfirm={() => onDelete(todo.id)}
        title="タスクの削除"
        message={`「${todo.title}」を削除してもよろしいですか？この操作は取り消せません。`}
      />
    </>
  )
}
