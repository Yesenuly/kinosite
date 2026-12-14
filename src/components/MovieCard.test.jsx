import { render, screen } from '@testing-library/react'
import { MemoryRouter } from 'react-router-dom'
import { describe, expect, it } from 'vitest'
import MovieCard from './MovieCard.jsx'

const movie = {
  id: 42,
  title: 'Дюна',
  poster_path: '/dune.jpg',
  release_date: '2021-09-15',
  vote_average: 7.8,
}

function renderCard(props) {
  render(
    <MemoryRouter>
      <MovieCard
        movie={movie}
        isFavorite={false}
        onToggleFavorite={() => {}}
        {...props}
      />
    </MemoryRouter>,
  )
}

describe('MovieCard', () => {
  it('показывает название, постер с alt и ссылку на фильм', () => {
    renderCard()

    expect(screen.getByRole('heading', { name: 'Дюна' })).toBeInTheDocument()
    expect(
      screen.getByRole('img', { name: 'Постер фильма «Дюна»' }),
    ).toBeInTheDocument()
    expect(screen.getByRole('link', { name: 'Дюна' })).toHaveAttribute(
      'href',
      '/movies/42',
    )
  })

  it('показывает заглушку, если постера нет', () => {
    renderCard({ movie: { ...movie, poster_path: null } })

    expect(
      screen.getByRole('img', { name: 'Нет постера фильма «Дюна»' }),
    ).toBeInTheDocument()
  })

  it('передаёт состояние избранного через aria-pressed', () => {
    renderCard({ isFavorite: true })

    expect(
      screen.getByRole('button', { name: 'В избранное', pressed: true }),
    ).toBeInTheDocument()
  })
})
