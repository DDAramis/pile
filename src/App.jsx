import { useState } from 'react'
import './App.css'

function App() {
  const [view, setView] = useState('library')

  return (
    <div className="app">
      <header>
        <h1>pile</h1>
        <nav>
          <button onClick={() => setView('library')}>my pile</button>
          <button onClick={() => setView('search')}>search</button>
        </nav>
      </header>

      <main>
        {view === 'library' && <p>your pile is empty.</p>}
        {view === 'search' && <p>search for a game...</p>}
      </main>
    </div>
  )
}

export default App
