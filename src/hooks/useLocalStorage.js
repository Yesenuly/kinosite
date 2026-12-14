import { useEffect, useState } from 'react'

/**
 * useState, значение которого сохраняется в localStorage под ключом key.
 */
function useLocalStorage(key, initialValue) {
  const [value, setValue] = useState(() => {
    try {
      const saved = window.localStorage.getItem(key)
      return saved === null ? initialValue : JSON.parse(saved)
    } catch {
      // хранилище недоступно или в нём испорченные данные
      return initialValue
    }
  })

  useEffect(() => {
    try {
      window.localStorage.setItem(key, JSON.stringify(value))
    } catch {
      // переполнение или приватный режим: работаем без сохранения
    }
  }, [key, value])

  return [value, setValue]
}

export default useLocalStorage
