import { Link } from 'react-router-dom'
import { formatRating, getPosterUrl, getYear } from '../utils/movie.js'
import styles from './MovieCard.module.css'

function MovieCard({ movie }) {
  const posterUrl = getPosterUrl(movie.poster_path)

  return (
    <article className={styles.card}>
      {posterUrl ? (
        <img
          className={styles.poster}
          src={posterUrl}
          alt={`Постер фильма «${movie.title}»`}
          loading="lazy"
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
      <h2 className={styles.title}>
        <Link className={styles.link} to={`/movies/${movie.id}`}>
          {movie.title}
        </Link>
      </h2>
      <p className={styles.meta}>
        <span>{getYear(movie.release_date)}</span>
        <span>Рейтинг: {formatRating(movie.vote_average)}</span>
      </p>
    </article>
  )
}

export default MovieCard
