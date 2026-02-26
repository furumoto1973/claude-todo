import { useState, type FormEvent } from 'react'
import { Button } from '../common/Button'
import { DEFAULT_CATEGORIES } from '../../constants'
import type { Priority } from '../../types/todo'

interface TodoFormProps {
  onAdd: (input: { title: string; priority: Priority; category: string; dueDate: string | null }) => void
  categories: string[]
}

export function TodoForm({ onAdd, categories }: TodoFormProps) {
  const [title, setTitle] = useState('')
  const [priority, setPriority] = useState<Priority>('medium')
  const [category, setCategory] = useState('')
  const [dueDate, setDueDate] = useState('')
  const [isExpanded, setIsExpanded] = useState(false)

  const allCategories = Array.from(new Set([...DEFAULT_CATEGORIES, ...categories])).sort()

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault()
    const trimmed = title.trim()
    if (!trimmed) return

    onAdd({
      title: trimmed,
      priority,
      category: category.trim(),
      dueDate: dueDate || null,
    })

    setTitle('')
    setPriority('medium')
    setCategory('')
    setDueDate('')
  }

  return (
    <form onSubmit={handleSubmit} className="rounded-lg bg-white p-4 shadow-sm border border-gray-200">
      <div className="flex gap-2">
        <input
          type="text"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          placeholder="新しいタスクを入力..."
          className="flex-1 rounded-md border border-gray-300 px-3 py-2 text-sm focus:border-indigo-500 focus:outline-none focus:ring-1 focus:ring-indigo-500"
          aria-label="タスク名"
        />
        <Button type="submit" disabled={!title.trim()}>
          追加
        </Button>
        <Button
          type="button"
          variant="ghost"
          onClick={() => setIsExpanded(!isExpanded)}
          aria-label="詳細オプション"
          aria-expanded={isExpanded}
        >
          <svg
            className={`h-5 w-5 transition-transform ${isExpanded ? 'rotate-180' : ''}`}
            fill="none"
            viewBox="0 0 24 24"
            strokeWidth="1.5"
            stroke="currentColor"
          >
            <path strokeLinecap="round" strokeLinejoin="round" d="M19.5 8.25l-7.5 7.5-7.5-7.5" />
          </svg>
        </Button>
      </div>

      {isExpanded && (
        <div className="mt-3 grid grid-cols-1 gap-3 sm:grid-cols-3">
          <div>
            <label htmlFor="priority" className="block text-xs font-medium text-gray-600 mb-1">
              優先度
            </label>
            <select
              id="priority"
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
            <label htmlFor="category" className="block text-xs font-medium text-gray-600 mb-1">
              カテゴリ
            </label>
            <input
              id="category"
              type="text"
              list="category-list"
              value={category}
              onChange={(e) => setCategory(e.target.value)}
              placeholder="カテゴリを入力..."
              className="w-full rounded-md border border-gray-300 px-3 py-2 text-sm focus:border-indigo-500 focus:outline-none focus:ring-1 focus:ring-indigo-500"
            />
            <datalist id="category-list">
              {allCategories.map((cat) => (
                <option key={cat} value={cat} />
              ))}
            </datalist>
          </div>

          <div>
            <label htmlFor="dueDate" className="block text-xs font-medium text-gray-600 mb-1">
              期限
            </label>
            <input
              id="dueDate"
              type="date"
              value={dueDate}
              onChange={(e) => setDueDate(e.target.value)}
              className="w-full rounded-md border border-gray-300 px-3 py-2 text-sm focus:border-indigo-500 focus:outline-none focus:ring-1 focus:ring-indigo-500"
            />
          </div>
        </div>
      )}
    </form>
  )
}
