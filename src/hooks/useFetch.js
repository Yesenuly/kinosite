import { useCallback, useEffect, useState } from 'react'

/**
 * Загружает данные и отменяет запрос, если он больше не нужен.
 *
 * fetcher получает { signal } и возвращает промис. Его ссылка должна быть
 * стабильной (функция вне компонента или useCallback), иначе запрос будет
 * повторяться после каждого рендера.
 *
 * refetch() запускает тот же запрос ещё раз.
 */
function useFetch(fetcher) {
  const [attempt, setAttempt] = useState(0)
  const [result, setResult] = useState({
    fetcher: null,
    attempt: 0,
    data: null,
    error: null,
  })

  useEffect(() => {
    const controller = new AbortController()
    const { signal } = controller

    fetcher({ signal })
      .then((data) => {
        if (!signal.aborted) {
          setResult({ fetcher, attempt, data, error: null })
        }
      })
      .catch((error) => {
        // отмена запроса - не ошибка, пользователю её не показываем
        if (!signal.aborted) {
          setResult({ fetcher, attempt, data: null, error })
        }
      })

    return () => controller.abort()
  }, [fetcher, attempt])

  const refetch = useCallback(() => setAttempt((value) => value + 1), [])

  // пока сохранённый результат относится к другому запросу, идёт загрузка
  const loading = result.fetcher !== fetcher || result.attempt !== attempt

  return {
    data: loading ? null : result.data,
    loading,
    error: loading ? null : result.error,
    refetch,
  }
}

export default useFetch
