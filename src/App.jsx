import { useState, useEffect } from 'react'
import { searchGames } from './api/rawg'
import { usePile } from './hooks/usePile'
import GameCard from './components/GameCard'
import './App.css'

function App() {
  const [view, setView] = useState('library')
  const [query, setQuery] = useState('')
  const [results, setResults] = useState([])
  const [loading, setLoading] = useState(false)
  const [filter, setFilter] = useState('all')
  const [sort, setSort] = useState('added')
  const [dark, setDark] = useState(() => localStorage.getItem('dark') === '1')
  const { pile, add, remove, setStatus, setRating } = usePile()

  useEffect(() => {
    document.body.classList.toggle('dark', dark)
    localStorage.setItem('dark', dark ? '1' : '0')
  }, [dark])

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
          <button onClick={() => setView('library')}>
            my pile ({pile.length})
          </button>
          <button onClick={() => setView('search')}>search</button>
          <button onClick={() => setDark(!dark)}>{dark ? '☀' : '☾'}</button>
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
                  {['all', 'backlog', 'playing', 'finished'].map((f) => (
                    <button
                      key={f}
                      className={filter === f ? 'active' : ''}
                      onClick={() => setFilter(f)}
                    >
                      {f}
                    </button>
                  ))}
                  <select value={sort} onChange={(e) => setSort(e.target.value)}>
                    <option value="added">recently added</option>
                    <option value="rating">rating</option>
                    <option value="name">name</option>
                  </select>
                </div>
                <div className="results">
                  {pile
                    .filter((g) => filter === 'all' || g.status === filter)
                    .slice()
                    .sort((a, b) => {
                      if (sort === 'rating') return (b.rating || 0) - (a.rating || 0)
                      if (sort === 'name') return a.name.localeCompare(b.name)
                      return 0
                    })
                    .map((g) => (
                      <GameCard
                        key={g.id}
                        game={g}
                        onStatus={setStatus}
                        onRate={setRating}
                        onRemove={remove}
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
                <GameCard key={g.id} game={g} onAdd={add} />
              ))}
            </div>
          </div>
        )}
      </main>
    </div>
  )
}

export default App
