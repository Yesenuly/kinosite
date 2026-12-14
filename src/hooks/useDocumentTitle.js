import { useEffect } from 'react'

/**
 * Ставит заголовок вкладки для текущей страницы.
 */
function useDocumentTitle(title) {
  useEffect(() => {
    document.title = `${title} — Киносайт`
  }, [title])
}

export default useDocumentTitle
