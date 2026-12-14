import { useCallback, useState } from 'react'
import { getMovieTrailer } from '../api/tmdb.js'
import useFetch from '../hooks/useFetch.js'
import Modal from './Modal.jsx'
import styles from './TrailerButton.module.css'

function TrailerButton({ movieId, title }) {
  const [isOpen, setIsOpen] = useState(false)

  const fetchTrailer = useCallback(
    ({ signal }) => getMovieTrailer(movieId, { signal }),
    [movieId],
  )
  const { data: trailer } = useFetch(fetchTrailer)

  const close = useCallback(() => setIsOpen(false), [])

  function open(event) {
    // Safari не фокусирует кнопку по клику, а фокус нужно будет вернуть на неё
    event.currentTarget.focus()
    setIsOpen(true)
  }

  // пока трейлер ищется, не найден или запрос не удался, кнопки нет
  if (!trailer) return null

  return (
    <>
      <button className={styles.button} type="button" onClick={open}>
        Смотреть трейлер
      </button>
      {isOpen && (
        <Modal onClose={close}>
          <Modal.Header>Трейлер фильма «{title}»</Modal.Header>
          <Modal.Body>
            <iframe
              className={styles.video}
              src={`https://www.youtube.com/embed/${trailer.key}`}
              title={`Трейлер фильма «${title}»`}
              allow="encrypted-media; fullscreen; picture-in-picture"
              referrerPolicy="strict-origin-when-cross-origin"
            />
          </Modal.Body>
          <Modal.Footer>
            <a
              href={`https://www.youtube.com/watch?v=${trailer.key}`}
              target="_blank"
              rel="noreferrer"
            >
              Открыть на YouTube
            </a>
          </Modal.Footer>
        </Modal>
      )}
    </>
  )
}

export default TrailerButton
