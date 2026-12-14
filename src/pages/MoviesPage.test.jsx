import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { MemoryRouter } from 'react-router-dom'
import { describe, expect, it, vi } from 'vitest'
import FavoritesProvider from '../context/FavoritesProvider.jsx'
import MoviesPage from './MoviesPage.jsx'

vi.mock('../api/tmdb.js', () => ({
  getPopularMovies: vi.fn(async () => ({
    results: [
      { id: 1, title: 'Боевик года', genre_ids: [28] },
      { id: 2, title: 'Смешное кино', genre_ids: [35] },
    ],
  })),
  searchMovies: vi.fn(async () => ({ results: [] })),
  getGenres: vi.fn(async () => ({
    genres: [
      { id: 28, name: 'боевик' },
      { id: 35, name: 'комедия' },
      { id: 99, name: 'документальный' },
    ],
  })),
}))

async function setup() {
  const user = userEvent.setup()
  render(
    <FavoritesProvider>
      <MemoryRouter>
        <MoviesPage />
      </MemoryRouter>
    </FavoritesProvider>,
  )
  // ждём, пока придут и фильмы, и жанры
  await screen.findByRole('heading', { name: 'Боевик года' })
  await screen.findByRole('option', { name: 'комедия' })
  return { user, genre: screen.getByRole('combobox', { name: 'Жанр' }) }
}

const queryMovie = (name) => screen.queryByRole('heading', { name })

describe('MoviesPage: фильтр по жанру', () => {
  it('оставляет только фильмы выбранного жанра', async () => {
    const { user, genre } = await setup()

    await user.selectOptions(genre, 'комедия')

    expect(queryMovie('Смешное кино')).toBeInTheDocument()
    expect(queryMovie('Боевик года')).not.toBeInTheDocument()

    await user.selectOptions(genre, 'Все жанры')

    expect(queryMovie('Смешное кино')).toBeInTheDocument()
    expect(queryMovie('Боевик года')).toBeInTheDocument()
  })

  it('сообщает, когда в жанре ничего нет', async () => {
    const { user, genre } = await setup()

    await user.selectOptions(genre, 'документальный')

    expect(screen.getByText('Ничего не найдено')).toBeInTheDocument()
  })
})
