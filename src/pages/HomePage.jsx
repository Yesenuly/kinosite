import useDocumentTitle from '../hooks/useDocumentTitle.js'

function HomePage() {
  useDocumentTitle('Главная')
  return <h1>Главная</h1>
}

export default HomePage
