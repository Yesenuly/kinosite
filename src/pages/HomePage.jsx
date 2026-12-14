import { Link } from 'react-router-dom'
import { getTrendingMovies } from '../api/tmdb.js'
import EmptyState from '../components/EmptyState.jsx'
import ErrorMessage from '../components/ErrorMessage.jsx'
import Loader from '../components/Loader.jsx'
import MovieList from '../components/MovieList.jsx'
import useDocumentTitle from '../hooks/useDocumentTitle.js'
import useFavorites from '../hooks/useFavorites.js'
import useFetch from '../hooks/useFetch.js'
import styles from './HomePage.module.css'

const TRENDING_COUNT = 8

function TrendingMovies() {
  // getTrendingMovies объявлена вне компонента, её ссылка не меняется
  const { data, loading, error, refetch } = useFetch(getTrendingMovies)

  if (loading) return <Loader />
  if (error) return <ErrorMessage message={error.message} onRetry={refetch} />
  if (data.results.length === 0) {
    return <EmptyState message="Сейчас в тренде ничего нет" />
  }

  return (
    <MovieList
      movies={data.results.slice(0, TRENDING_COUNT)}
      headingLevel="h3"
    />
  )
}

function HomePage() {
  useDocumentTitle('Главная')
  const { favorites } = useFavorites()

  return (
    <>
      <div className={styles.hero}>
        <h1 className={styles.title}>Киносайт</h1>
        <p className={styles.lead}>
          Находите фильмы, смотрите трейлеры и сохраняйте то, что хотите
          посмотреть позже.
        </p>
        <Link className={styles.cta} to="/movies">
          Смотреть каталог
        </Link>
      </div>

      <section className={styles.section} aria-labelledby="trending-title">
        <h2 id="trending-title">Сейчас в тренде</h2>
        <TrendingMovies />
      </section>

      <section className={styles.section} aria-labelledby="favorites-title">
        <h2 id="favorites-title">Ваше избранное</h2>
        <p>Фильмов в избранном: {favorites.length}</p>
        <Link to="/favorites">Перейти в избранное</Link>
      </section>
    </>
  )
}

export default HomePage
