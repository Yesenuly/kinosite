import styles from './FavoriteButton.module.css'

function FavoriteButton({ isFavorite, onClick, className = '' }) {
  return (
    <button
      className={`${styles.button} ${className}`}
      type="button"
      aria-label="В избранное"
      title={isFavorite ? 'Убрать из избранного' : 'Добавить в избранное'}
      aria-pressed={isFavorite}
      onClick={onClick}
    >
      <span aria-hidden="true">{isFavorite ? '♥' : '♡'}</span>
    </button>
  )
}

export default FavoriteButton
