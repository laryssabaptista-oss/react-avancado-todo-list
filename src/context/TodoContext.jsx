import { createContext, useContext, useMemo, useState } from 'react'
import useLocalStorage from '../hooks/useLocalStorage'

const TodoContext = createContext()

const tarefasIniciais = [
  {
    id: 1,
    text: 'Assistir aula sobre Context API',
    completed: false,
  },
  {
    id: 2,
    text: 'Revisar useState e useEffect',
    completed: false,
  },
  {
    id: 3,
    text: 'Estudar JavaScript: map, filter e reduce',
    completed: true,
  },
]

export function TodoProvider({ children }) {
  const [todos, setTodos] = useLocalStorage(
    'plano-de-estudos-tarefas',
    tarefasIniciais,
  )

  const [filter, setFilter] = useState('all')

  function addTodo(text) {
    const newTodo = {
      id: Date.now(),
      text,
      completed: false,
    }

    setTodos((currentTodos) => [...currentTodos, newTodo])
  }

  function toggleTodo(id) {
    setTodos((currentTodos) =>
      currentTodos.map((todo) =>
        todo.id === id
          ? { ...todo, completed: !todo.completed }
          : todo,
      ),
    )
  }

  function removeTodo(id) {
    setTodos((currentTodos) =>
      currentTodos.filter((todo) => todo.id !== id),
    )
  }

  const filteredTodos = useMemo(() => {
    if (filter === 'pending') {
      return todos.filter((todo) => !todo.completed)
    }

    if (filter === 'completed') {
      return todos.filter((todo) => todo.completed)
    }

    return todos
  }, [todos, filter])

  const statistics = useMemo(() => {
    const completed = todos.filter((todo) => todo.completed).length
    const pending = todos.length - completed

    return {
      total: todos.length,
      pending,
      completed,
    }
  }, [todos])

  return (
    <TodoContext.Provider
      value={{
        todos,
        filteredTodos,
        filter,
        statistics,
        addTodo,
        toggleTodo,
        removeTodo,
        setFilter,
      }}
    >
      {children}
    </TodoContext.Provider>
  )
}

// eslint-disable-next-line react-refresh/only-export-components
export function useTodos() {
  return useContext(TodoContext)
}