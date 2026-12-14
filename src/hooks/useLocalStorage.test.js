import { act, renderHook } from '@testing-library/react'
import { describe, expect, it } from 'vitest'
import useLocalStorage from './useLocalStorage.js'

const read = (key) => JSON.parse(window.localStorage.getItem(key))

describe('useLocalStorage', () => {
  it('берёт начальное значение, если в хранилище пусто', () => {
    const { result } = renderHook(() => useLocalStorage('key', 'start'))

    expect(result.current[0]).toBe('start')
    expect(read('key')).toBe('start')
  })

  it('читает сохранённое значение', () => {
    window.localStorage.setItem('key', JSON.stringify([1, 2]))

    const { result } = renderHook(() => useLocalStorage('key', []))

    expect(result.current[0]).toEqual([1, 2])
  })

  it('сохраняет новое значение', () => {
    const { result } = renderHook(() => useLocalStorage('key', 0))

    act(() => result.current[1](5))

    expect(result.current[0]).toBe(5)
    expect(read('key')).toBe(5)
  })

  it('поддерживает функцию обновления', () => {
    const { result } = renderHook(() => useLocalStorage('key', 1))

    act(() => result.current[1]((value) => value + 1))

    expect(result.current[0]).toBe(2)
  })

  it('не падает на испорченных данных', () => {
    window.localStorage.setItem('key', '{broken')

    const { result } = renderHook(() => useLocalStorage('key', 'start'))

    expect(result.current[0]).toBe('start')
  })
})
