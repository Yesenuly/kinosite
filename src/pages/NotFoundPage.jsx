import useDocumentTitle from '../hooks/useDocumentTitle.js'

function NotFoundPage() {
  useDocumentTitle('Страница не найдена')
  return <h1>Страница не найдена</h1>
}

export default NotFoundPage
