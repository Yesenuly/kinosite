import { getPopularMovies } from '../api/tmdb.js'
import EmptyState from '../components/EmptyState.jsx'
import ErrorMessage from '../components/ErrorMessage.jsx'
import Loader from '../components/Loader.jsx'
import MovieList from '../components/MovieList.jsx'
import useFetch from '../hooks/useFetch.js'

// объявлена вне компонента, чтобы ссылка на функцию не менялась между рендерами
function fetchPopularMovies({ signal }) {
  return getPopularMovies(1, { signal })
}

function MoviesContent() {
  const { data, loading, error, refetch } = useFetch(fetchPopularMovies)

  if (loading) return <Loader />
  if (error) return <ErrorMessage message={error.message} onRetry={refetch} />
  if (data.results.length === 0) {
    return <EmptyState message="Фильмы не найдены" />
  }

  return <MovieList movies={data.results} />
}

function MoviesPage() {
  return (
    <>
      <h1>Фильмы</h1>
      <MoviesContent />
    </>
  )
}

export default MoviesPage
