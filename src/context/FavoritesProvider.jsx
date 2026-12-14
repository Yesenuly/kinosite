import { useCallback, useMemo } from 'react'
import useLocalStorage from '../hooks/useLocalStorage.js'
import { FavoritesContext } from './FavoritesContext.js'

// храним только то, что нужно карточке
function toFavorite({ id, title, poster_path, release_date, vote_average }) {
  return { id, title, poster_path, release_date, vote_average }
}

// в localStorage может оказаться что угодно, нам нужен массив
function toList(value) {
  return Array.isArray(value) ? value : []
}

function addTo(list, movie) {
  return list.some((item) => item.id === movie.id)
    ? list
    : [...list, toFavorite(movie)]
}

function removeFrom(list, id) {
  return list.filter((item) => item.id !== id)
}

function FavoritesProvider({ children }) {
  const [stored, setStored] = useLocalStorage('favorites', [])
  const favorites = useMemo(() => toList(stored), [stored])

  const add = useCallback(
    (movie) => setStored((saved) => addTo(toList(saved), movie)),
    [setStored],
  )

  const remove = useCallback(
    (id) => setStored((saved) => removeFrom(toList(saved), id)),
    [setStored],
  )

  const toggle = useCallback(
    (movie) =>
      setStored((saved) => {
        const list = toList(saved)
        return list.some((item) => item.id === movie.id)
          ? removeFrom(list, movie.id)
          : addTo(list, movie)
      }),
    [setStored],
  )

  const isFavorite = useCallback(
    (id) => favorites.some((item) => item.id === id),
    [favorites],
  )

  const value = useMemo(
    () => ({ favorites, add, remove, toggle, isFavorite }),
    [favorites, add, remove, toggle, isFavorite],
  )

  return (
    <FavoritesContext.Provider value={value}>
      {children}
    </FavoritesContext.Provider>
  )
}

export default FavoritesProvider
