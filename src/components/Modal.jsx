import { useContext, useEffect, useId, useRef } from 'react'
import { createPortal } from 'react-dom'
import { ModalContext } from '../context/ModalContext.js'
import styles from './Modal.module.css'

function useModal() {
  const context = useContext(ModalContext)
  if (!context) {
    throw new Error('Modal.Header, Body и Footer нужны внутри <Modal>')
  }
  return context
}

/**
 * Модальное окно. Открыто, пока компонент есть на странице.
 *
 * <Modal onClose={close}>
 *   <Modal.Header>Заголовок</Modal.Header>
 *   <Modal.Body>...</Modal.Body>
 *   <Modal.Footer>...</Modal.Footer>
 * </Modal>
 */
function Modal({ onClose, children }) {
  const titleId = useId()
  const dialogRef = useRef(null)

  useEffect(() => {
    // элемент, с которого открыли окно: вернём на него фокус
    const opener = document.activeElement
    const page = document.getElementById('root')

    // inert выключает всю страницу под окном, поэтому Tab не уходит из него
    page?.setAttribute('inert', '')
    dialogRef.current.focus()

    return () => {
      page?.removeAttribute('inert')
      opener?.focus()
    }
  }, [])

  useEffect(() => {
    function handleKeyDown(event) {
      if (event.key === 'Escape') onClose()
    }

    document.addEventListener('keydown', handleKeyDown)
    return () => document.removeEventListener('keydown', handleKeyDown)
  }, [onClose])

  function handleBackdropClick(event) {
    // клики внутри окна тоже всплывают сюда, их пропускаем
    if (event.target === event.currentTarget) onClose()
  }

  // портал в body: окно оказывается вне #root и не попадает под inert
  return createPortal(
    <ModalContext.Provider value={{ titleId, onClose }}>
      <div
        className={styles.backdrop}
        data-testid="modal-backdrop"
        onClick={handleBackdropClick}
      >
        <div
          className={styles.dialog}
          role="dialog"
          aria-modal="true"
          aria-labelledby={titleId}
          tabIndex={-1}
          ref={dialogRef}
        >
          {children}
        </div>
      </div>
    </ModalContext.Provider>,
    document.body,
  )
}

function ModalHeader({ children }) {
  const { titleId, onClose } = useModal()

  return (
    <div className={styles.header}>
      <h2 className={styles.title} id={titleId}>
        {children}
      </h2>
      <button
        className={styles.close}
        type="button"
        aria-label="Закрыть"
        onClick={onClose}
      >
        <span aria-hidden="true">×</span>
      </button>
    </div>
  )
}

function ModalBody({ children }) {
  return <div className={styles.body}>{children}</div>
}

function ModalFooter({ children }) {
  return <div className={styles.footer}>{children}</div>
}

Modal.Header = ModalHeader
Modal.Body = ModalBody
Modal.Footer = ModalFooter

export default Modal
