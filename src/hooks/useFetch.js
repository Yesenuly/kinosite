import { useEffect, useState } from 'react'

/**
 * Загружает данные и отменяет запрос, если он больше не нужен.
 *
 * fetcher получает { signal } и возвращает промис. Его ссылка должна быть
 * стабильной (функция вне компонента или useCallback), иначе запрос будет
 * повторяться после каждого рендера.
 */
function useFetch(fetcher) {
  const [result, setResult] = useState({
    fetcher: null,
    data: null,
    error: null,
  })

  useEffect(() => {
    const controller = new AbortController()
    const { signal } = controller

    fetcher({ signal })
      .then((data) => {
        if (!signal.aborted) setResult({ fetcher, data, error: null })
      })
      .catch((error) => {
        // отмена запроса - не ошибка, пользователю её не показываем
        if (!signal.aborted) setResult({ fetcher, data: null, error })
      })

    return () => controller.abort()
  }, [fetcher])

  // пока сохранённый результат относится к другому запросу, идёт загрузка
  const loading = result.fetcher !== fetcher

  return {
    data: loading ? null : result.data,
    loading,
    error: loading ? null : result.error,
  }
}

export default useFetch
