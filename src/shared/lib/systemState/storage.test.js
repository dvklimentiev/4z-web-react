import { beforeEach, describe, expect, test } from 'vitest'
import {
  getSystemStateSnapshot,
  resetSystemState,
  subscribeSystemState,
  updateSystemState,
} from './index'

function createMemoryStorage() {
  const values = new Map()

  return {
    getItem(key) {
      return values.get(String(key)) ?? null
    },

    setItem(key, value) {
      values.set(String(key), String(value))
    },

    removeItem(key) {
      values.delete(String(key))
    },
  }
}

beforeEach(() => {
  Object.defineProperty(globalThis, 'localStorage', {
    configurable: true,
    value: createMemoryStorage(),
  })

  resetSystemState()
})

describe('System state storage', () => {
  test('уведомляет подписчика после изменения состояния', () => {
    let callCount = 0

    const unsubscribe = subscribeSystemState(() => {
      callCount += 1
    })

    updateSystemState((state) => ({
      ...state,
      layout: {
        ...state.layout,
        theme: 'dark',
      },
    }))

    expect(callCount).toBe(1)

    unsubscribe()

    updateSystemState((state) => ({
      ...state,
      layout: {
        ...state.layout,
        theme: 'light',
      },
    }))

    expect(callCount).toBe(1)
  })

  test('сохраняет snapshot до следующего изменения', () => {
    const firstSnapshot = getSystemStateSnapshot()
    const sameSnapshot = getSystemStateSnapshot()

    expect(sameSnapshot).toBe(firstSnapshot)

    updateSystemState((state) => ({
      ...state,
      layout: {
        ...state.layout,
        theme: 'dark',
      },
    }))

    const nextSnapshot = getSystemStateSnapshot()

    expect(nextSnapshot).not.toBe(firstSnapshot)
    expect(nextSnapshot.layout.theme).toBe('dark')
    expect(getSystemStateSnapshot()).toBe(nextSnapshot)
  })
})
