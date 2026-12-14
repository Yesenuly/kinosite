import { useCallback } from 'react'
import { Link, useNavigate, useParams } from 'react-router-dom'
import { getMovieDetails } from '../api/tmdb.js'
import EmptyState from '../components/EmptyState.jsx'
import ErrorMessage from '../components/ErrorMessage.jsx'
import FavoriteButton from '../components/FavoriteButton.jsx'
import Loader from '../components/Loader.jsx'
import TrailerButton from '../components/TrailerButton.jsx'
import useDocumentTitle from '../hooks/useDocumentTitle.js'
import useFavorites from '../hooks/useFavorites.js'
import useFetch from '../hooks/useFetch.js'
import {
  formatRating,
  formatRuntime,
  getPosterUrl,
  getYear,
} from '../utils/movie.js'
import styles from './MovieDetailsPage.module.css'

function MovieDetails({ movie }) {
  const { isFavorite, toggle } = useFavorites()
  const posterUrl = getPosterUrl(movie.poster_path)
  const genres = movie.genres?.map((genre) => genre.name).join(', ')

  return (
    <article className={styles.movie}>
      {posterUrl ? (
        <img
          className={styles.poster}
          src={posterUrl}
          alt={`Постер фильма «${movie.title}»`}
        />
      ) : (
        <div
          className={`${styles.poster} ${styles.placeholder}`}
          role="img"
          aria-label={`Нет постера фильма «${movie.title}»`}
        >
          Нет постера
        </div>
      )}
      <div className={styles.info}>
        <h1 className={styles.title}>{movie.title}</h1>
        <FavoriteButton
          isFavorite={isFavorite(movie.id)}
          onClick={() => toggle(movie)}
        />
        <TrailerButton movieId={movie.id} title={movie.title} />
        <p>{movie.overview || 'Описание отсутствует.'}</p>
        <dl className={styles.facts}>
          <dt>Жанры</dt>
          <dd>{genres || 'не указаны'}</dd>
          <dt>Год</dt>
          <dd>{getYear(movie.release_date)}</dd>
          <dt>Рейтинг</dt>
          <dd>{formatRating(movie.vote_average)}</dd>
          <dt>Длительность</dt>
          <dd>{formatRuntime(movie.runtime)}</dd>
        </dl>
      </div>
    </article>
  )
}

function MovieDetailsPage() {
  const { id } = useParams()
  const navigate = useNavigate()

  const fetchMovie = useCallback(
    ({ signal }) => getMovieDetails(id, { signal }),
    [id],
  )
  const { data, loading, error, refetch } = useFetch(fetchMovie)
  const notFound = error?.status === 404
  useDocumentTitle(data?.title ?? (notFound ? 'Фильм не найден' : 'О фильме'))

  function renderContent() {
    if (loading) return <Loader />
    if (notFound) {
      return (
        <EmptyState message="Такого фильма нет. Возможно, ссылка неверная.">
          <Link to="/movies">Перейти к списку фильмов</Link>
        </EmptyState>
      )
    }
    if (error) {
      return <ErrorMessage message={error.message} onRetry={refetch} />
    }
    return <MovieDetails movie={data} />
  }

  return (
    <>
      <button className={styles.back} type="button" onClick={() => navigate(-1)}>
        ← Назад
      </button>
      {/* пока фильма нет, у страницы всё равно должен быть заголовок */}
      {!data && <h1>{notFound ? 'Фильм не найден' : 'О фильме'}</h1>}
      {renderContent()}
    </>
  )
}

export default MovieDetailsPage
