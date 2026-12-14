import { Route, Routes } from 'react-router-dom'
import Layout from './components/Layout.jsx'
import FavoritesPage from './pages/FavoritesPage.jsx'
import FeedbackPage from './pages/FeedbackPage.jsx'
import HomePage from './pages/HomePage.jsx'
import MovieDetailsPage from './pages/MovieDetailsPage.jsx'
import MoviesPage from './pages/MoviesPage.jsx'
import NotFoundPage from './pages/NotFoundPage.jsx'

function App() {
  return (
    <Routes>
      <Route element={<Layout />}>
        <Route index element={<HomePage />} />
        <Route path="movies" element={<MoviesPage />} />
        <Route path="movies/:id" element={<MovieDetailsPage />} />
        <Route path="favorites" element={<FavoritesPage />} />
        <Route path="feedback" element={<FeedbackPage />} />
        <Route path="*" element={<NotFoundPage />} />
      </Route>
    </Routes>
  )
}

export default App
