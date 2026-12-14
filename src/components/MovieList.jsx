import useFavorites from '../hooks/useFavorites.js'
import MovieCard from './MovieCard.jsx'
import styles from './MovieList.module.css'

function MovieList({ movies, headingLevel }) {
  const { isFavorite, toggle } = useFavorites()

  return (
    <ul className={styles.list}>
      {movies.map((movie) => (
        <li key={movie.id}>
          <MovieCard
            movie={movie}
            isFavorite={isFavorite(movie.id)}
            onToggleFavorite={toggle}
            headingLevel={headingLevel}
          />
        </li>
      ))}
    </ul>
  )
}

export default MovieList
