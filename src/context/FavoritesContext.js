import { createContext } from 'react'

// контекст лежит отдельно от провайдера, чтобы не ломать быстрое обновление Vite
export const FavoritesContext = createContext(null)
