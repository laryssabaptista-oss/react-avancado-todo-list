import { useTodos } from '../../context/TodoContext'
import TodoItem from '../TodoItem/TodoItem'

function TodoList() {
  const { filteredTodos } = useTodos()

  if (filteredTodos.length === 0) {
    return (
      <section className="todo-list-card empty-list">
        <h2>Seu planner está vazio</h2>
        <p>Adicione sua primeira meta de estudo para começar.</p>
      </section>
    )
  }

  return (
    <section className="todo-list-card">
      <ul className="todo-list">
        {filteredTodos.map((todo) => (
          <TodoItem key={todo.id} todo={todo} />
        ))}
      </ul>
    </section>
  )
}

export default TodoList