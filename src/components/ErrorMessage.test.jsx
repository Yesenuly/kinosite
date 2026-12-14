import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { describe, expect, it, vi } from 'vitest'
import ErrorMessage from './ErrorMessage.jsx'

describe('ErrorMessage', () => {
  it('показывает текст и вызывает onRetry по кнопке', async () => {
    const user = userEvent.setup()
    const onRetry = vi.fn()
    render(<ErrorMessage message="Нет сети" onRetry={onRetry} />)

    expect(screen.getByRole('alert')).toHaveTextContent('Нет сети')
    expect(onRetry).not.toHaveBeenCalled()

    await user.click(screen.getByRole('button', { name: 'Повторить' }))

    expect(onRetry).toHaveBeenCalledTimes(1)
  })
})
