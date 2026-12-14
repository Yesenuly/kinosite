import { useContext } from 'react'
import { FavoritesContext } from '../context/FavoritesContext.js'

function useFavorites() {
  const context = useContext(FavoritesContext)
  if (!context) {
    throw new Error('useFavorites нужно вызывать внутри FavoritesProvider')
  }
  return context
}

export default useFavorites
