import { useId } from 'react'
import styles from './Field.module.css'

function SearchBar({ value, onChange }) {
  const id = useId()

  return (
    // поиск идёт по мере ввода, поэтому Enter не должен перезагружать страницу
    <form
      className={styles.field}
      role="search"
      onSubmit={(event) => event.preventDefault()}
    >
      <label htmlFor={id}>Поиск фильма</label>
      <input
        id={id}
        className={styles.control}
        type="search"
        value={value}
        onChange={(event) => onChange(event.target.value)}
      />
    </form>
  )
}

export default SearchBar
