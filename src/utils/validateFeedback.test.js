import { describe, expect, it } from 'vitest'
import { validateFeedback } from './validateFeedback.js'

const valid = {
  name: 'Аня',
  email: 'anya@example.com',
  rating: '8',
  text: 'Отличный сайт, спасибо',
}

describe('validateFeedback', () => {
  it('не находит ошибок в правильных данных', () => {
    expect(validateFeedback(valid)).toEqual({})
  })

  it('находит ошибки во всех пустых полях', () => {
    const errors = validateFeedback({
      name: '',
      email: '',
      rating: '',
      text: '',
    })

    expect(Object.keys(errors)).toEqual(['name', 'email', 'rating', 'text'])
  })

  it.each([
    ['name', ' А '],
    ['email', 'anya.example.com'],
    ['email', 'anya@example'],
    ['email', 'a nya@example.com'],
    ['rating', '0'],
    ['rating', '11'],
    ['rating', '5.5'],
    ['text', '   коротко   '],
  ])('отклоняет поле %s со значением "%s"', (field, value) => {
    const errors = validateFeedback({ ...valid, [field]: value })

    expect(Object.keys(errors)).toEqual([field])
  })

  it.each([
    ['name', 'Ян'],
    ['rating', '1'],
    ['rating', '10'],
    ['text', '1234567890'],
  ])('принимает граничное значение %s = "%s"', (field, value) => {
    expect(validateFeedback({ ...valid, [field]: value })).toEqual({})
  })
})
