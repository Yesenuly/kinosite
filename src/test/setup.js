import '@testing-library/jest-dom/vitest'
import { cleanup } from '@testing-library/react'
import { afterEach } from 'vitest'

// после каждого теста убираем отрисованное и очищаем хранилище
afterEach(() => {
  cleanup()
  window.localStorage.clear()
})
