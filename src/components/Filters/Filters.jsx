import { useTodos } from '../../context/TodoContext'

function Filters() {
  const { filter, setFilter, statistics } = useTodos()

  return (
    <nav className="filters" aria-label="Filtros de tarefas">
      <button
        type="button"
        className={filter === 'all' ? 'active' : ''}
        onClick={() => setFilter('all')}
      >
        Todas ({statistics.total})
      </button>

      <button
        type="button"
        className={filter === 'pending' ? 'active' : ''}
        onClick={() => setFilter('pending')}
      >
        Pendentes ({statistics.pending})
      </button>

      <button
        type="button"
        className={filter === 'completed' ? 'active' : ''}
        onClick={() => setFilter('completed')}
      >
        Concluídas ({statistics.completed})
      </button>
    </nav>
  )
}

export default Filters