import { useState } from 'react'
import FormField from '../components/FormField.jsx'
import { validateFeedback } from '../utils/validateFeedback.js'
import styles from './FeedbackPage.module.css'
import useDocumentTitle from '../hooks/useDocumentTitle.js'

const EMPTY_FORM = { name: '', email: '', rating: '', text: '' }
const RATINGS = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10]

function FeedbackPage() {
  useDocumentTitle('Обратная связь')
  const [values, setValues] = useState(EMPTY_FORM)
  const [touched, setTouched] = useState({})
  const [isSent, setIsSent] = useState(false)

  const errors = validateFeedback(values)
  const isValid = Object.keys(errors).length === 0

  // ошибку показываем только после того, как пользователь покинул поле
  const getError = (name) => (touched[name] ? errors[name] : undefined)

  function handleChange(event) {
    const { name, value } = event.target
    setValues((current) => ({ ...current, [name]: value }))
    setIsSent(false)
  }

  function handleBlur(event) {
    const { name } = event.target
    setTouched((current) => ({ ...current, [name]: true }))
  }

  function handleSubmit(event) {
    event.preventDefault()
    if (!isValid) return

    // сервера в проекте нет, поэтому отзыв никуда не отправляется
    setValues(EMPTY_FORM)
    setTouched({})
    setIsSent(true)
  }

  function getInputProps(name) {
    return {
      name,
      value: values[name],
      onChange: handleChange,
      onBlur: handleBlur,
    }
  }

  return (
    <>
      <h1>Обратная связь</h1>
      <form className={styles.form} onSubmit={handleSubmit} noValidate>
        <FormField label="Имя" error={getError('name')}>
          {(field) => (
            <input
              {...field}
              {...getInputProps('name')}
              type="text"
              autoComplete="name"
              required
            />
          )}
        </FormField>

        <FormField label="Email" error={getError('email')}>
          {(field) => (
            <input
              {...field}
              {...getInputProps('email')}
              type="email"
              autoComplete="email"
              required
            />
          )}
        </FormField>

        <FormField label="Оценка" error={getError('rating')}>
          {(field) => (
            <select {...field} {...getInputProps('rating')} required>
              <option value="">Выберите оценку</option>
              {RATINGS.map((rating) => (
                <option key={rating} value={rating}>
                  {rating}
                </option>
              ))}
            </select>
          )}
        </FormField>

        <FormField label="Отзыв" error={getError('text')}>
          {(field) => (
            <textarea {...field} {...getInputProps('text')} rows={5} required />
          )}
        </FormField>

        <button className={styles.submit} type="submit" disabled={!isValid}>
          Отправить
        </button>
      </form>

      {/* область всегда в разметке, чтобы скринридер заметил новый текст */}
      <p className={styles.success} role="status">
        {isSent ? 'Спасибо! Ваш отзыв отправлен.' : ''}
      </p>
    </>
  )
}

export default FeedbackPage
