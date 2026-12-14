import { useId } from 'react'
import styles from './Field.module.css'

/**
 * Подпись, поле и текст ошибки под ним. children - функция, которая получает
 * атрибуты для самого поля.
 */
function FormField({ label, error, children }) {
  const id = useId()
  const errorId = `${id}-error`

  return (
    <div className={styles.field}>
      <label htmlFor={id}>{label}</label>
      {children({
        id,
        className: styles.control,
        'aria-invalid': Boolean(error),
        'aria-describedby': error ? errorId : undefined,
      })}
      {error && (
        <span id={errorId} className={styles.error}>
          {error}
        </span>
      )}
    </div>
  )
}

export default FormField
