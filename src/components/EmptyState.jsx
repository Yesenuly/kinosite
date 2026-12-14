import styles from './EmptyState.module.css'

function EmptyState({ message, children }) {
  return (
    <div className={styles.empty}>
      <p>{message}</p>
      {children}
    </div>
  )
}

export default EmptyState
