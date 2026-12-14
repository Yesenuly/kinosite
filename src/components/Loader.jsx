import styles from './Loader.module.css'

function Loader() {
  return (
    <p className={styles.loader} role="status">
      Загрузка…
    </p>
  )
}

export default Loader
