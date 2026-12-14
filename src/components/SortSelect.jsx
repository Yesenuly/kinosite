import { useId } from 'react'
import styles from './Field.module.css'

function SortSelect({ value, onChange }) {
  const id = useId()

  return (
    <div className={styles.field}>
      <label htmlFor={id}>Сортировка</label>
      <select
        id={id}
        className={styles.control}
        value={value}
        onChange={(event) => onChange(event.target.value)}
      >
        <option value="">По умолчанию</option>
        <option value="rating">По рейтингу</option>
        <option value="year">По году</option>
        <option value="title">По названию</option>
      </select>
    </div>
  )
}

export default SortSelect
