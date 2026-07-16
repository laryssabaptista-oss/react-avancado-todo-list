import { memo } from 'react'
import { useTodos } from '../../context/TodoContext'

function TodoItem({ todo }) {
  const { toggleTodo, removeTodo } = useTodos()

  return (
    <li className={`todo-item ${todo.completed ? 'completed' : ''}`}>
      <button
        type="button"
        className="todo-checkbox"
        onClick={() => toggleTodo(todo.id)}
        aria-label={
          todo.completed
            ? `Marcar ${todo.text} como pendente`
            : `Marcar ${todo.text} como concluída`
        }
      >
        {todo.completed ? '✓' : ''}
      </button>

      <span className="todo-text">{todo.text}</span>

      <button
        type="button"
        className="complete-button"
        onClick={() => toggleTodo(todo.id)}
      >
        {todo.completed ? 'Desfazer' : 'Concluir'}
      </button>

      <button
        type="button"
        className="delete-button"
        onClick={() => removeTodo(todo.id)}
        aria-label={`Excluir ${todo.text}`}
      >
        Excluir
      </button>
    </li>
  )
}

export default memo(TodoItem)