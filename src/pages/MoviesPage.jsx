import { useCallback, useMemo, useState } from 'react'
import { getGenres, getPopularMovies, searchMovies } from '../api/tmdb.js'
import EmptyState from '../components/EmptyState.jsx'
import ErrorMessage from '../components/ErrorMessage.jsx'
import GenreFilter from '../components/GenreFilter.jsx'
import Loader from '../components/Loader.jsx'
import MovieList from '../components/MovieList.jsx'
import SearchBar from '../components/SearchBar.jsx'
import SortSelect from '../components/SortSelect.jsx'
import useDebounce from '../hooks/useDebounce.js'
import useFetch from '../hooks/useFetch.js'
import { sortMovies } from '../utils/sortMovies.js'
import styles from './MoviesPage.module.css'
import useDocumentTitle from '../hooks/useDocumentTitle.js'

function MoviesPage() {
  useDocumentTitle('Фильмы')
  const [query, setQuery] = useState('')
  const [genreId, setGenreId] = useState('')
  const [sortBy, setSortBy] = useState('')
  const debouncedQuery = useDebounce(query.trim(), 500)

  const fetchMovies = useCallback(
    ({ signal }) =>
      debouncedQuery
        ? searchMovies(debouncedQuery, { signal })
        : getPopularMovies(1, { signal }),
    [debouncedQuery],
  )
  const movies = useFetch(fetchMovies)
  // getGenres объявлена вне компонента, её ссылка и так не меняется
  const genres = useFetch(getGenres)

  const visibleMovies = useMemo(() => {
    const list = movies.data?.results ?? []
    const filtered = genreId
      ? list.filter((movie) => movie.genre_ids?.includes(Number(genreId)))
      : list
    return sortMovies(filtered, sortBy)
  }, [movies.data, genreId, sortBy])

  function renderMovies() {
    if (movies.loading) return <Loader />
    if (movies.error) {
      return (
        <ErrorMessage
          message={movies.error.message}
          onRetry={movies.refetch}
        />
      )
    }
    if (visibleMovies.length === 0) {
      return <EmptyState message="Ничего не найдено" />
    }
    return <MovieList movies={visibleMovies} />
  }

  return (
    <>
      <h1>Фильмы</h1>
      <div className={styles.controls}>
        <SearchBar value={query} onChange={setQuery} />
        <GenreFilter
          genres={genres.data?.genres ?? []}
          value={genreId}
          onChange={setGenreId}
        />
        <SortSelect value={sortBy} onChange={setSortBy} />
      </div>
      {genres.error && (
        <ErrorMessage
          message={`Не удалось загрузить жанры. ${genres.error.message}`}
          onRetry={genres.refetch}
        />
      )}
      {renderMovies()}
    </>
  )
}

export default MoviesPage
