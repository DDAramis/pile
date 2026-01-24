import { useState, useEffect } from 'react'
import { searchGames } from './api/rawg'
import GameCard from './components/GameCard'
import './App.css'

function App() {
  const [view, setView] = useState('library')
  const [query, setQuery] = useState('')
  const [results, setResults] = useState([])
  const [loading, setLoading] = useState(false)
  const [filter, setFilter] = useState('all')
  const [pile, setPile] = useState(() => {
    const saved = localStorage.getItem('pile')
    return saved ? JSON.parse(saved) : []
  })

  useEffect(() => {
    localStorage.setItem('pile', JSON.stringify(pile))
  }, [pile])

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

  function addToPile(game) {
    if (pile.find((g) => g.id === game.id)) return
    setPile([...pile, { ...game, status: 'backlog' }])
  }

  function updateStatus(id, status) {
    setPile(pile.map((g) => (g.id === id ? { ...g, status } : g)))
  }

  function removeFromPile(id) {
    setPile(pile.filter((g) => g.id !== id))
  }

  return (
    <div className="app">
      <header>
        <h1>pile</h1>
        <nav>
          <button onClick={() => setView('library')}>
            my pile ({pile.length})
          </button>
          <button onClick={() => setView('search')}>search</button>
        </nav>
      </header>

      <main>
        {view === 'library' && (
          <div>
            {pile.length === 0 ? (
              <p>your pile is empty.</p>
            ) : (
              <>
                <div className="filters">
                  <button onClick={() => setFilter('all')}>all</button>
                  <button onClick={() => setFilter('backlog')}>backlog</button>
                  <button onClick={() => setFilter('playing')}>playing</button>
                  <button onClick={() => setFilter('finished')}>finished</button>
                </div>
                <div className="results">
                  {pile
                    .filter((g) => filter === 'all' || g.status === filter)
                    .map((g) => (
                      <GameCard
                        key={g.id}
                        game={g}
                        onStatus={updateStatus}
                        onRemove={removeFromPile}
                      />
                    ))}
                </div>
              </>
            )}
          </div>
        )}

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
                <GameCard key={g.id} game={g} onAdd={addToPile} />
              ))}
            </div>
          </div>
        )}
      </main>
    </div>
  )
}

export default App
