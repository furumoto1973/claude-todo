import { useState } from 'react'
import { Layout } from './components/layout/Layout'
import { TodoForm } from './components/todo/TodoForm'
import { TodoList } from './components/todo/TodoList'
import { TodoEditModal } from './components/todo/TodoEditModal'
import { SearchInput } from './components/filter/SearchInput'
import { FilterBar } from './components/filter/FilterBar'
import { TodoStats } from './components/stats/TodoStats'
import { useTodos } from './hooks/useTodos'
import { useFilteredTodos } from './hooks/useFilteredTodos'
import type { Todo } from './types/todo'

function App() {
  const { todos, addTodo, toggleTodo, updateTodo, deleteTodo, categories } = useTodos()
  const { filters, filteredTodos, setFilter, resetFilters } = useFilteredTodos(todos)
  const [editingTodo, setEditingTodo] = useState<Todo | null>(null)

  return (
    <Layout>
      <div className="space-y-6">
        <TodoStats todos={todos} />

        <TodoForm onAdd={addTodo} categories={categories} />

        <div className="space-y-3">
          <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
            <FilterBar
              filters={filters}
              categories={categories}
              onFilterChange={setFilter}
              onReset={resetFilters}
            />
            <div className="w-full sm:w-64">
              <SearchInput
                value={filters.searchQuery}
                onChange={(value) => setFilter('searchQuery', value)}
              />
            </div>
          </div>

          <div className="text-sm text-gray-500">
            {filteredTodos.length !== todos.length
              ? `${filteredTodos.length}件のタスク (全${todos.length}件中)`
              : `${filteredTodos.length}件のタスク`}
          </div>
        </div>

        <TodoList
          todos={filteredTodos}
          onToggle={toggleTodo}
          onEdit={setEditingTodo}
          onDelete={deleteTodo}
        />
      </div>

      <TodoEditModal
        todo={editingTodo}
        isOpen={editingTodo !== null}
        onClose={() => setEditingTodo(null)}
        onSave={updateTodo}
        categories={categories}
      />
    </Layout>
  )
}

export default App
