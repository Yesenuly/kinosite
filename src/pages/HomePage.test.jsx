import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { MemoryRouter } from 'react-router-dom'
import { beforeEach, describe, expect, it, vi } from 'vitest'
import { getTrendingMovies } from '../api/tmdb.js'
import FavoritesProvider from '../context/FavoritesProvider.jsx'
import HomePage from './HomePage.jsx'

vi.mock('../api/tmdb.js', () => ({ getTrendingMovies: vi.fn() }))

const movies = Array.from({ length: 10 }, (_, index) => ({
  id: index + 1,
  title: `Фильм ${index + 1}`,
}))

function renderPage() {
  render(
    <FavoritesProvider>
      <MemoryRouter>
        <HomePage />
      </MemoryRouter>
    </FavoritesProvider>,
  )
}

describe('HomePage', () => {
  beforeEach(() => {
    vi.mocked(getTrendingMovies).mockReset()
    vi.mocked(getTrendingMovies).mockResolvedValue({ results: movies })
  })

  it('показывает приветствие и 8 фильмов в тренде', async () => {
    renderPage()

    expect(
      screen.getByRole('link', { name: 'Смотреть каталог' }),
    ).toHaveAttribute('href', '/movies')
    expect(
      await screen.findAllByRole('heading', { level: 3 }),
    ).toHaveLength(8)
  })

  it('обновляет счётчик избранного', async () => {
    const user = userEvent.setup()
    renderPage()
    const [firstHeart] = await screen.findAllByRole('button', {
      name: 'В избранное',
    })

    expect(screen.getByText('Фильмов в избранном: 0')).toBeInTheDocument()
    await user.click(firstHeart)

    expect(screen.getByText('Фильмов в избранном: 1')).toBeInTheDocument()
  })

  it('после ошибки загружает фильмы по кнопке «Повторить»', async () => {
    vi.mocked(getTrendingMovies).mockRejectedValueOnce(new Error('Нет сети'))
    const user = userEvent.setup()
    renderPage()

    expect(await screen.findByRole('alert')).toHaveTextContent('Нет сети')
    await user.click(screen.getByRole('button', { name: 'Повторить' }))

    expect(
      await screen.findByRole('heading', { name: 'Фильм 1' }),
    ).toBeInTheDocument()
  })

  it('сообщает о пустом списке', async () => {
    vi.mocked(getTrendingMovies).mockResolvedValue({ results: [] })
    renderPage()

    expect(
      await screen.findByText('Сейчас в тренде ничего нет'),
    ).toBeInTheDocument()
  })
})
