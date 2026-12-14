import styles from './EmptyState.module.css'

function EmptyState({ message }) {
  return <p className={styles.empty}>{message}</p>
}

export default EmptyState
