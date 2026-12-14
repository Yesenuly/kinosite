import { describe, expect, it } from 'vitest'
import { sortMovies } from './sortMovies.js'

const movies = [
  { id: 1, title: 'Бета', release_date: '2001-05-01', vote_average: 5 },
  { id: 2, title: 'Альфа', release_date: '', vote_average: 9 },
  { id: 3, title: 'Гамма', release_date: '2020-01-01', vote_average: 7 },
]

const ids = (list) => list.map((movie) => movie.id)

describe('sortMovies', () => {
  it('сортирует по рейтингу от высокого к низкому', () => {
    expect(ids(sortMovies(movies, 'rating'))).toEqual([2, 3, 1])
  })

  it('сортирует по году от новых к старым, без даты в конце', () => {
    expect(ids(sortMovies(movies, 'year'))).toEqual([3, 1, 2])
  })

  it('сортирует по названию по алфавиту', () => {
    expect(ids(sortMovies(movies, 'title'))).toEqual([2, 1, 3])
  })

  it('без сортировки сохраняет исходный порядок', () => {
    expect(ids(sortMovies(movies, ''))).toEqual([1, 2, 3])
  })

  it('не меняет исходный массив', () => {
    const original = [...movies]

    const result = sortMovies(movies, 'rating')

    expect(movies).toEqual(original)
    expect(result).not.toBe(movies)
  })
})
