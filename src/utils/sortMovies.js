function getReleaseYear(movie) {
  return Number(movie.release_date?.slice(0, 4)) || 0
}

const comparators = {
  // сначала высокий рейтинг
  rating: (a, b) => (b.vote_average ?? 0) - (a.vote_average ?? 0),
  // сначала новые, фильмы без даты в конце
  year: (a, b) => getReleaseYear(b) - getReleaseYear(a),
  // по алфавиту
  title: (a, b) => a.title.localeCompare(b.title, 'ru'),
}

/**
 * Возвращает отсортированную копию списка, исходный массив не меняется.
 * При неизвестном sortBy порядок остаётся как пришёл от TMDB.
 */
export function sortMovies(movies, sortBy) {
  const compare = comparators[sortBy]
  return compare ? [...movies].sort(compare) : [...movies]
}
