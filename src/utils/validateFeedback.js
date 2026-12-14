const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

/**
 * Возвращает объект с ошибками по полям. Пустой объект означает, что всё верно.
 */
export function validateFeedback({ name, email, rating, text }) {
  const errors = {}

  if (name.trim().length < 2) {
    errors.name = 'Введите имя, минимум 2 символа'
  }
  if (!EMAIL_PATTERN.test(email.trim())) {
    errors.email = 'Введите email в формате name@example.com'
  }

  const score = Number(rating)
  if (!Number.isInteger(score) || score < 1 || score > 10) {
    errors.rating = 'Выберите оценку от 1 до 10'
  }
  if (text.trim().length < 10) {
    errors.text = 'Напишите отзыв, минимум 10 символов'
  }

  return errors
}
