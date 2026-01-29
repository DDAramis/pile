import Rating from './Rating'

function GameCard({ game, onAdd, onStatus, onRemove, onRate }) {
  const year = game.released ? game.released.slice(0, 4) : '?'
  const platforms = game.platforms
    ? game.platforms.map((p) => p.platform.name).join(', ')
    : ''

  return (
    <div className="game-card">
      {game.background_image && (
        <img src={game.background_image} alt={game.name} />
      )}
      <div className="game-card-body">
        <h3>{game.name}</h3>
        <p className="year">{year}</p>
        <p className="platforms">{platforms}</p>
        {onAdd && (
          <button onClick={() => onAdd(game)}>+ add to pile</button>
        )}
        {onStatus && (
          <select
            value={game.status || 'backlog'}
            onChange={(e) => onStatus(game.id, e.target.value)}
          >
            <option value="backlog">backlog</option>
            <option value="playing">playing</option>
            <option value="finished">finished</option>
          </select>
        )}
        {onRate && (
          <Rating
            value={game.rating || 0}
            onChange={(v) => onRate(game.id, v)}
          />
        )}
        {onRemove && (
          <button className="remove" onClick={() => onRemove(game.id)}>
            remove
          </button>
        )}
      </div>
    </div>
  )
}

export default GameCard
