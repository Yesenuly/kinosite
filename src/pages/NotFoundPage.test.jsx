import { render, screen } from '@testing-library/react'
import { describe, expect, it } from 'vitest'
import NotFoundPage from './NotFoundPage.jsx'

describe('NotFoundPage', () => {
  it('показывает заголовок и меняет название вкладки', () => {
    render(<NotFoundPage />)

    expect(
      screen.getByRole('heading', { level: 1, name: 'Страница не найдена' }),
    ).toBeInTheDocument()
    expect(document.title).toBe('Страница не найдена — Киносайт')
  })
})
