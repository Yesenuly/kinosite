import { NavLink } from 'react-router-dom'
import useFavorites from '../hooks/useFavorites.js'
import styles from './NavMenu.module.css'

const links = [
  { to: '/', label: 'Главная' },
  { to: '/movies', label: 'Фильмы' },
  { to: '/favorites', label: 'Избранное' },
  { to: '/feedback', label: 'Обратная связь' },
]

function getLinkClass({ isActive }) {
  return isActive ? `${styles.link} ${styles.active}` : styles.link
}

function NavMenu() {
  const { favorites } = useFavorites()

  return (
    <nav aria-label="Основное меню">
      <ul className={styles.list}>
        {links.map(({ to, label }) => (
          <li key={to}>
            <NavLink to={to} end={to === '/'} className={getLinkClass}>
              {label}
              {to === '/favorites' && favorites.length > 0 && (
                <span> ({favorites.length})</span>
              )}
            </NavLink>
          </li>
        ))}
      </ul>
    </nav>
  )
}

export default NavMenu
