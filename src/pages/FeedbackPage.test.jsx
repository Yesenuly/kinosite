import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { describe, expect, it } from 'vitest'
import FeedbackPage from './FeedbackPage.jsx'

function setup() {
  const user = userEvent.setup()
  render(<FeedbackPage />)
  return {
    user,
    name: screen.getByRole('textbox', { name: 'Имя' }),
    email: screen.getByRole('textbox', { name: 'Email' }),
    rating: screen.getByRole('combobox', { name: 'Оценка' }),
    text: screen.getByRole('textbox', { name: 'Отзыв' }),
    submit: screen.getByRole('button', { name: 'Отправить' }),
  }
}

describe('FeedbackPage', () => {
  it('показывает ошибки под полями после ухода из них', async () => {
    const { user, name, email, submit } = setup()

    await user.type(name, 'А')
    expect(name).toBeValid()

    await user.tab()
    await user.type(email, 'не-email')
    await user.tab()

    expect(name).toBeInvalid()
    expect(name).toHaveAccessibleDescription('Введите имя, минимум 2 символа')
    expect(email).toHaveAccessibleDescription(
      'Введите email в формате name@example.com',
    )
    expect(submit).toBeDisabled()
  })

  it('разблокирует кнопку, отправляет форму и показывает успех', async () => {
    const { user, name, email, rating, text, submit } = setup()
    expect(submit).toBeDisabled()

    await user.type(name, 'Аня')
    await user.type(email, 'anya@example.com')
    await user.selectOptions(rating, '9')
    await user.type(text, 'Отличный сайт, спасибо')
    expect(submit).toBeEnabled()

    await user.click(submit)

    expect(screen.getByRole('status')).toHaveTextContent(
      'Спасибо! Ваш отзыв отправлен.',
    )
    expect(name).toHaveValue('')
    expect(email).toHaveValue('')
    expect(rating).toHaveValue('')
    expect(text).toHaveValue('')
    expect(submit).toBeDisabled()
  })
})
