import './App.css'
import Header from './components/Header/Header'
import ProgressCard from './components/ProgressCard/ProgressCard'
import TodoForm from './components/TodoForm/TodoForm'
import Filters from './components/Filters/Filters'
import TodoList from './components/TodoList/TodoList'

function App() {
  return (
    <main className="app">
      <Header />

      <ProgressCard />

      <TodoForm />

      <Filters />

      <TodoList />

      <footer className="footer">
        <span aria-hidden="true">♡</span>
        <p>Pequenas ações diárias constroem grandes conquistas.</p>
      </footer>
    </main>
  )
}

export default App