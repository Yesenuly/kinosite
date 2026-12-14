import { useContext } from 'react'
import { ThemeContext } from '../context/ThemeContext.js'

function useTheme() {
  const context = useContext(ThemeContext)
  if (!context) {
    throw new Error('useTheme нужно вызывать внутри ThemeProvider')
  }
  return context
}

export default useTheme
