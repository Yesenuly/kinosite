import { useId } from 'react'
import styles from './Field.module.css'

function GenreFilter({ genres, value, onChange }) {
  const id = useId()

  return (
    <div className={styles.field}>
      <label htmlFor={id}>Жанр</label>
      <select
        id={id}
        className={styles.control}
        value={value}
        onChange={(event) => onChange(event.target.value)}
      >
        <option value="">Все жанры</option>
        {genres.map((genre) => (
          <option key={genre.id} value={genre.id}>
            {genre.name}
          </option>
        ))}
      </select>
    </div>
  )
}

export default GenreFilter
