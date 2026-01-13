// rawg.io api wrapper
const KEY = import.meta.env.VITE_RAWG_KEY
const BASE = "https://api.rawg.io/api"

export async function searchGames(query) {
  const url = `${BASE}/games?key=${KEY}&search=${encodeURIComponent(query)}&page_size=20`
  const res = await fetch(url)
  if (!res.ok) throw new Error("could not fetch")
  const data = await res.json()
  return data.results
}
