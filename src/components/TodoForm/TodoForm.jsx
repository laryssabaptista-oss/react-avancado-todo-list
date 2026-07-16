import { useState } from 'react'
import { useTodos } from '../../context/TodoContext'

function TodoForm() {
  const [text, setText] = useState('')
  const { addTodo } = useTodos()

  function handleSubmit(event) {
    event.preventDefault()

    const normalizedText = text.trim()

    if (!normalizedText) {
      return
    }

    addTodo(normalizedText)
    setText('')
  }

  return (
    <section className="todo-form-card">
      <h2>Nova meta de estudo</h2>

      <form className="todo-form" onSubmit={handleSubmit}>
        <input
          type="text"
          value={text}
          onChange={(event) => setText(event.target.value)}
          placeholder="Ex: Revisar Hooks do React"
          aria-label="Digite uma nova meta de estudo"
        />

        <button type="submit">
          <span aria-hidden="true">＋</span>
          Adicionar
        </button>
      </form>
    </section>
  )
}

export default TodoForm