import { useState, useEffect, type FormEvent } from 'react'
import { Modal } from '../common/Modal'
import { Button } from '../common/Button'
import { DEFAULT_CATEGORIES } from '../../constants'
import type { Todo, Priority } from '../../types/todo'

interface TodoEditModalProps {
  todo: Todo | null
  isOpen: boolean
  onClose: () => void
  onSave: (id: string, input: { title?: string; priority?: Priority; category?: string; dueDate?: string | null }) => void
  categories: string[]
}

export function TodoEditModal({ todo, isOpen, onClose, onSave, categories }: TodoEditModalProps) {
  const [title, setTitle] = useState('')
  const [priority, setPriority] = useState<Priority>('medium')
  const [category, setCategory] = useState('')
  const [dueDate, setDueDate] = useState('')

  const allCategories = Array.from(new Set([...DEFAULT_CATEGORIES, ...categories])).sort()

  useEffect(() => {
    if (isOpen && todo) {
      setTitle(todo.title)
      setPriority(todo.priority)
      setCategory(todo.category)
      setDueDate(todo.dueDate || '')
    }
  }, [isOpen, todo])

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault()
    if (!todo) return
    const trimmed = title.trim()
    if (!trimmed) return

    onSave(todo.id, {
      title: trimmed,
      priority,
      category: category.trim(),
      dueDate: dueDate || null,
    })
    onClose()
  }

  return (
    <Modal isOpen={isOpen} onClose={onClose} title="タスクを編集">
      <form onSubmit={handleSubmit} className="space-y-4">
        <div>
          <label htmlFor="edit-title" className="block text-sm font-medium text-gray-700 mb-1">
            タスク名
          </label>
          <input
            id="edit-title"
            type="text"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            className="w-full rounded-md border border-gray-300 px-3 py-2 text-sm focus:border-indigo-500 focus:outline-none focus:ring-1 focus:ring-indigo-500"
          />
        </div>

        <div>
          <label htmlFor="edit-priority" className="block text-sm font-medium text-gray-700 mb-1">
            優先度
          </label>
          <select
            id="edit-priority"
            value={priority}
            onChange={(e) => setPriority(e.target.value as Priority)}
            className="w-full rounded-md border border-gray-300 px-3 py-2 text-sm focus:border-indigo-500 focus:outline-none focus:ring-1 focus:ring-indigo-500"
          >
            <option value="high">高</option>
            <option value="medium">中</option>
            <option value="low">低</option>
          </select>
        </div>

        <div>
          <label htmlFor="edit-category" className="block text-sm font-medium text-gray-700 mb-1">
            カテゴリ
          </label>
          <input
            id="edit-category"
            type="text"
            list="edit-category-list"
            value={category}
            onChange={(e) => setCategory(e.target.value)}
            placeholder="カテゴリを入力..."
            className="w-full rounded-md border border-gray-300 px-3 py-2 text-sm focus:border-indigo-500 focus:outline-none focus:ring-1 focus:ring-indigo-500"
          />
          <datalist id="edit-category-list">
            {allCategories.map((cat) => (
              <option key={cat} value={cat} />
            ))}
          </datalist>
        </div>

        <div>
          <label htmlFor="edit-dueDate" className="block text-sm font-medium text-gray-700 mb-1">
            期限
          </label>
          <input
            id="edit-dueDate"
            type="date"
            value={dueDate}
            onChange={(e) => setDueDate(e.target.value)}
            className="w-full rounded-md border border-gray-300 px-3 py-2 text-sm focus:border-indigo-500 focus:outline-none focus:ring-1 focus:ring-indigo-500"
          />
        </div>

        <div className="flex justify-end gap-3 pt-2">
          <Button type="button" variant="secondary" onClick={onClose}>
            キャンセル
          </Button>
          <Button type="submit" disabled={!title.trim()}>
            保存
          </Button>
        </div>
      </form>
    </Modal>
  )
}
