function GameCard({ game, onAdd }) {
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
      </div>
    </div>
  )
}

export default GameCard
