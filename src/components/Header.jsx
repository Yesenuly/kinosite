import { Link } from 'react-router-dom'
import NavMenu from './NavMenu.jsx'
import ThemeToggle from './ThemeToggle.jsx'
import styles from './Header.module.css'

function Header() {
  return (
    <header className={styles.header}>
      <Link to="/" className={styles.logo}>
        Киносайт
      </Link>
      <NavMenu />
      <ThemeToggle />
    </header>
  )
}

export default Header
