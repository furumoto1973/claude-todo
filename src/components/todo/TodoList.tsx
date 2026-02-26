import type { Todo } from '../../types/todo'
import { TodoItem } from './TodoItem'
import { EmptyState } from '../common/EmptyState'

interface TodoListProps {
  todos: Todo[]
  onToggle: (id: string) => void
  onEdit: (todo: Todo) => void
  onDelete: (id: string) => void
}

export function TodoList({ todos, onToggle, onEdit, onDelete }: TodoListProps) {
  if (todos.length === 0) {
    return <EmptyState message="タスクがありません" description="新しいタスクを追加してみましょう" />
  }

  return (
    <div className="space-y-2" role="list" aria-label="タスク一覧">
      {todos.map((todo) => (
        <div key={todo.id} role="listitem">
          <TodoItem todo={todo} onToggle={onToggle} onEdit={onEdit} onDelete={onDelete} />
        </div>
      ))}
    </div>
  )
}
