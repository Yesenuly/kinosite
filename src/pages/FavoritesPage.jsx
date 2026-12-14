import { Link } from 'react-router-dom'
import EmptyState from '../components/EmptyState.jsx'
import MovieList from '../components/MovieList.jsx'
import useFavorites from '../hooks/useFavorites.js'
import useDocumentTitle from '../hooks/useDocumentTitle.js'

function FavoritesPage() {
  useDocumentTitle('Избранное')
  const { favorites } = useFavorites()

  return (
    <>
      <h1>Избранное</h1>
      {favorites.length === 0 ? (
        <EmptyState message="Здесь пока пусто.">
          <Link to="/movies">Выбрать фильмы</Link>
        </EmptyState>
      ) : (
        <MovieList movies={favorites} />
      )}
    </>
  )
}

export default FavoritesPage
