const IMAGE_BASE_URL = 'https://image.tmdb.org/t/p/w342'

export function getPosterUrl(posterPath) {
  return posterPath ? `${IMAGE_BASE_URL}${posterPath}` : null
}

export function getYear(releaseDate) {
  return releaseDate ? releaseDate.slice(0, 4) : 'Год неизвестен'
}

export function formatRuntime(minutes) {
  if (!minutes) return 'неизвестна'
  const hours = Math.floor(minutes / 60)
  const rest = minutes % 60
  return hours ? `${hours} ч ${rest} мин` : `${rest} мин`
}

export function formatRating(voteAverage) {
  // 0 в TMDB означает, что фильм ещё никто не оценил
  return voteAverage ? voteAverage.toFixed(1) : 'нет оценок'
}
