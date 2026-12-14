import { findTrailer } from '../utils/movie.js'

const BASE_URL = 'https://api.themoviedb.org/3'
const LANGUAGE = 'ru-RU'

async function request(path, params = {}, { signal } = {}) {
  const apiKey = import.meta.env.VITE_TMDB_KEY
  if (!apiKey) {
    throw new Error('Не задан ключ TMDB: добавьте VITE_TMDB_KEY в .env.local')
  }

  const query = new URLSearchParams({
    language: LANGUAGE,
    ...params,
    api_key: apiKey,
  })
  let response
  try {
    response = await fetch(`${BASE_URL}${path}?${query}`, { signal })
  } catch (error) {
    if (error.name === 'AbortError') throw error
    throw new Error('Не удалось связаться с TMDB. Проверьте подключение.', {
      cause: error,
    })
  }

  // fetch не считает статусы 4xx и 5xx ошибкой, поэтому проверяем сами
  if (!response.ok) {
    const error = new Error(`Ошибка TMDB: ${response.status}`)
    error.status = response.status
    throw error
  }

  return response.json()
}

export function getPopularMovies(page = 1, options) {
  return request('/movie/popular', { page }, options)
}

export function getTrendingMovies(options) {
  return request('/trending/movie/week', {}, options)
}

export function searchMovies(query, options) {
  return request('/search/movie', { query }, options)
}

export function getMovieDetails(id, options) {
  return request(`/movie/${encodeURIComponent(id)}`, {}, options)
}

export function getGenres(options) {
  return request('/genre/movie/list', {}, options)
}

export function getMovieVideos(id, { language = LANGUAGE, signal } = {}) {
  const path = `/movie/${encodeURIComponent(id)}/videos`
  return request(path, { language }, { signal })
}

// сначала ищем трейлер на русском, если его нет - на английском
export async function getMovieTrailer(id, { signal } = {}) {
  for (const language of [LANGUAGE, 'en-US']) {
    const { results } = await getMovieVideos(id, { language, signal })
    const trailer = findTrailer(results)
    if (trailer) return trailer
  }
  return null
}
