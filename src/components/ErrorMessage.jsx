import styles from './ErrorMessage.module.css'

function ErrorMessage({ message, onRetry }) {
  return (
    <div className={styles.error} role="alert">
      <p>{message}</p>
      <button className={styles.button} type="button" onClick={onRetry}>
        Повторить
      </button>
    </div>
  )
}

export default ErrorMessage
