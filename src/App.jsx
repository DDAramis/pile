import { useState } from 'react'
import { searchGames } from './api/rawg'
import GameCard from './components/GameCard'
import './App.css'

function App() {
  const [view, setView] = useState('library')
  const [query, setQuery] = useState('')
  const [results, setResults] = useState([])
  const [loading, setLoading] = useState(false)

  async function doSearch(e) {
    e.preventDefault()
    if (!query.trim()) return
    setLoading(true)
    try {
      const games = await searchGames(query)
      setResults(games)
    } catch (err) {
      console.error(err)
    }
    setLoading(false)
  }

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

        {view === 'search' && (
          <div>
            <form onSubmit={doSearch}>
              <input
                type="text"
                placeholder="search games..."
                value={query}
                onChange={(e) => setQuery(e.target.value)}
              />
              <button type="submit">go</button>
            </form>

            {loading && <p>loading...</p>}

            <div className="results">
              {results.map((g) => (
                <GameCard key={g.id} game={g} />
              ))}
            </div>
          </div>
        )}
      </main>
    </div>
  )
}

export default App
