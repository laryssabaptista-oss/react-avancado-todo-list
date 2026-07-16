import { useTodos } from '../../context/TodoContext'

function ProgressCard() {
  const { statistics } = useTodos()

  return (
    <section className="progress-card">
      <article className="progress-item">
        <span className="progress-icon" aria-hidden="true">☷</span>

        <div>
          <strong>{statistics.total}</strong>
          <span>Total de tarefas</span>
        </div>
      </article>

      <article className="progress-item">
        <span className="progress-icon" aria-hidden="true">◷</span>

        <div>
          <strong>{statistics.pending}</strong>
          <span>Pendentes</span>
        </div>
      </article>

      <article className="progress-item">
        <span className="progress-icon" aria-hidden="true">✓</span>

        <div>
          <strong>{statistics.completed}</strong>
          <span>Concluídas</span>
        </div>
      </article>
    </section>
  )
}

export default ProgressCard