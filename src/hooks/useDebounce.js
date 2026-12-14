import { useEffect, useState } from 'react'

/**
 * Возвращает value только после того, как оно не менялось delay миллисекунд.
 */
function useDebounce(value, delay) {
  const [debouncedValue, setDebouncedValue] = useState(value)

  useEffect(() => {
    const timerId = setTimeout(() => setDebouncedValue(value), delay)

    // новое значение отменяет предыдущий таймер
    return () => clearTimeout(timerId)
  }, [value, delay])

  return debouncedValue
}

export default useDebounce
