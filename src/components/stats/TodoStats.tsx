import type { Todo } from '../../types/todo'
import { isOverdue } from '../../utils/date'

interface TodoStatsProps {
  todos: Todo[]
}

export function TodoStats({ todos }: TodoStatsProps) {
  const total = todos.length
  const active = todos.filter((t) => t.status === 'active').length
  const completed = todos.filter((t) => t.status === 'completed').length
  const overdue = todos.filter((t) => t.status === 'active' && isOverdue(t.dueDate)).length

  if (total === 0) return null

  return (
    <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
      <StatCard label="全タスク" value={total} color="text-gray-700" bgColor="bg-gray-100" />
      <StatCard label="未完了" value={active} color="text-indigo-700" bgColor="bg-indigo-50" />
      <StatCard label="完了" value={completed} color="text-green-700" bgColor="bg-green-50" />
      <StatCard label="期限切れ" value={overdue} color="text-red-700" bgColor="bg-red-50" />
    </div>
  )
}

function StatCard({ label, value, color, bgColor }: { label: string; value: number; color: string; bgColor: string }) {
  return (
    <div className={`rounded-lg ${bgColor} px-4 py-3 text-center`}>
      <div className={`text-2xl font-bold ${color}`}>{value}</div>
      <div className="text-xs text-gray-500">{label}</div>
    </div>
  )
}
