import { useEffect, useId, useRef, useState } from 'react'
import { NavLink, useLocation } from 'react-router-dom'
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
  const { key: locationKey } = useLocation()
  // помним, на какой странице меню открыли: после перехода оно само закроется
  const [openedAt, setOpenedAt] = useState(null)
  const isOpen = openedAt === locationKey
  const listId = useId()
  const buttonRef = useRef(null)

  useEffect(() => {
    if (!isOpen) return undefined

    function handleKeyDown(event) {
      if (event.key !== 'Escape') return
      setOpenedAt(null)
      buttonRef.current.focus()
    }

    document.addEventListener('keydown', handleKeyDown)
    return () => document.removeEventListener('keydown', handleKeyDown)
  }, [isOpen])

  return (
    <nav className={styles.nav} aria-label="Основное меню">
      {/* кнопка видна только на узких экранах */}
      <button
        ref={buttonRef}
        className={styles.burger}
        type="button"
        aria-label="Меню"
        aria-expanded={isOpen}
        aria-controls={listId}
        onClick={() => setOpenedAt(isOpen ? null : locationKey)}
      >
        <span aria-hidden="true">{isOpen ? '×' : '☰'}</span>
      </button>
      <ul
        id={listId}
        className={isOpen ? `${styles.list} ${styles.open}` : styles.list}
      >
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
