import { useCallback, useLayoutEffect, useMemo, useState } from 'react'
import useLocalStorage from '../hooks/useLocalStorage.js'
import { ThemeContext } from './ThemeContext.js'

function getSystemTheme() {
  return window.matchMedia?.('(prefers-color-scheme: dark)').matches
    ? 'dark'
    : 'light'
}

function ThemeProvider({ children }) {
  // null - пользователь ещё не выбирал, тогда берём тему системы
  const [saved, setSaved] = useLocalStorage('theme', null)
  const [systemTheme] = useState(getSystemTheme)
  const theme = saved === 'light' || saved === 'dark' ? saved : systemTheme

  // useLayoutEffect: атрибут ставится до отрисовки, без мигания темы
  useLayoutEffect(() => {
    document.documentElement.dataset.theme = theme
  }, [theme])

  const toggleTheme = useCallback(
    () => setSaved(theme === 'dark' ? 'light' : 'dark'),
    [theme, setSaved],
  )

  const value = useMemo(() => ({ theme, toggleTheme }), [theme, toggleTheme])

  return (
    <ThemeContext.Provider value={value}>{children}</ThemeContext.Provider>
  )
}

export default ThemeProvider
