export type Priority = 'high' | 'medium' | 'low'
export type TodoStatus = 'active' | 'completed'

export interface Todo {
  id: string
  title: string
  priority: Priority
  category: string
  dueDate: string | null
  status: TodoStatus
  createdAt: string
  completedAt: string | null
}

export interface FilterState {
  status: 'all' | 'active' | 'completed'
  priority: 'all' | Priority
  category: string
  searchQuery: string
}
