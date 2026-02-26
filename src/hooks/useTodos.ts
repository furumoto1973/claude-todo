import { useCallback, useMemo } from 'react'
import { useLocalStorage } from './useLocalStorage'
import { generateId } from '../utils/id'
import { STORAGE_KEY } from '../constants'
import type { Todo, Priority } from '../types/todo'

interface AddTodoInput {
  title: string
  priority: Priority
  category: string
  dueDate: string | null
}

interface UpdateTodoInput {
  title?: string
  priority?: Priority
  category?: string
  dueDate?: string | null
}

export function useTodos() {
  const [todos, setTodos] = useLocalStorage<Todo[]>(STORAGE_KEY, [])

  const addTodo = useCallback((input: AddTodoInput) => {
    const newTodo: Todo = {
      id: generateId(),
      title: input.title,
      priority: input.priority,
      category: input.category,
      dueDate: input.dueDate || null,
      status: 'active',
      createdAt: new Date().toISOString(),
      completedAt: null,
    }
    setTodos((prev) => [newTodo, ...prev])
  }, [setTodos])

  const toggleTodo = useCallback((id: string) => {
    setTodos((prev) =>
      prev.map((todo) => {
        if (todo.id !== id) return todo
        const isCompleting = todo.status === 'active'
        return {
          ...todo,
          status: isCompleting ? 'completed' as const : 'active' as const,
          completedAt: isCompleting ? new Date().toISOString() : null,
        }
      })
    )
  }, [setTodos])

  const updateTodo = useCallback((id: string, input: UpdateTodoInput) => {
    setTodos((prev) =>
      prev.map((todo) => {
        if (todo.id !== id) return todo
        return { ...todo, ...input }
      })
    )
  }, [setTodos])

  const deleteTodo = useCallback((id: string) => {
    setTodos((prev) => prev.filter((todo) => todo.id !== id))
  }, [setTodos])

  const categories = useMemo(() => {
    const cats = new Set(todos.map((t) => t.category).filter(Boolean))
    return Array.from(cats).sort()
  }, [todos])

  return { todos, addTodo, toggleTodo, updateTodo, deleteTodo, categories }
}
