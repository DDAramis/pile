import { useState, useEffect } from 'react'

export function usePile() {
  const [pile, setPile] = useState(() => {
    const saved = localStorage.getItem('pile')
    return saved ? JSON.parse(saved) : []
  })

  useEffect(() => {
    localStorage.setItem('pile', JSON.stringify(pile))
  }, [pile])

  function add(game) {
    if (pile.find((g) => g.id === game.id)) return
    setPile([...pile, { ...game, status: 'backlog' }])
  }

  function remove(id) {
    setPile(pile.filter((g) => g.id !== id))
  }

  function setStatus(id, status) {
    setPile(pile.map((g) => (g.id === id ? { ...g, status } : g)))
  }

  function setRating(id, rating) {
    setPile(pile.map((g) => (g.id === id ? { ...g, rating } : g)))
  }

  return { pile, add, remove, setStatus, setRating }
}
