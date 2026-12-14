import { Suspense } from 'react'
import { Outlet } from 'react-router-dom'
import Footer from './Footer.jsx'
import Header from './Header.jsx'
import Loader from './Loader.jsx'
import styles from './Layout.module.css'

function Layout() {
  return (
    <div className={styles.layout}>
      <a className={styles.skip} href="#main-content">
        Перейти к содержимому
      </a>
      <Header />
      {/* tabIndex нужен, чтобы ссылка выше переносила сюда фокус */}
      <main className={styles.main} id="main-content" tabIndex={-1}>
        {/* Suspense внутри main: шапка и подвал не пропадают при загрузке */}
        <Suspense fallback={<Loader />}>
          <Outlet />
        </Suspense>
      </main>
      <Footer />
    </div>
  )
}

export default Layout
