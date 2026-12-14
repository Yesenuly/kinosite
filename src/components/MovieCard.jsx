import { memo, useCallback } from 'react'
import { Link } from 'react-router-dom'
import { formatRating, getPosterUrl, getYear } from '../utils/movie.js'
import FavoriteButton from './FavoriteButton.jsx'
import styles from './MovieCard.module.css'

function MovieCard({
  movie,
  isFavorite,
  onToggleFavorite,
  headingLevel: Heading = 'h2',
}) {
  const posterUrl = getPosterUrl(movie.poster_path)

  const handleToggle = useCallback(
    () => onToggleFavorite(movie),
    [onToggleFavorite, movie],
  )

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
      <Heading className={styles.title}>
        <Link className={styles.link} to={`/movies/${movie.id}`}>
          {movie.title}
        </Link>
      </Heading>
      <p className={styles.meta}>
        <span>{getYear(movie.release_date)}</span>
        <span>Рейтинг: {formatRating(movie.vote_average)}</span>
      </p>
      <FavoriteButton
        className={styles.favorite}
        isFavorite={isFavorite}
        onClick={handleToggle}
      />
    </article>
  )
}

// memo: при изменении избранного перерисовывается только затронутая карточка
export default memo(MovieCard)
