let notifications = []
let nextId = 0

const listeners = new Set()
const timers = new Map()

function emit() {
  listeners.forEach((listener) => listener())
}

function remove(id) {
  clearTimeout(timers.get(id))
  timers.delete(id)

  notifications = notifications.filter((item) => item.id !== id)
  emit()
}

function dismiss(id) {
  const notification = notifications.find((item) => item.id === id)

  if (!notification || notification.isClosing) return

  clearTimeout(timers.get(id))

  const reducedMotion = globalThis.matchMedia?.(
    '(prefers-reduced-motion: reduce)',
  )?.matches

  if (reducedMotion) {
    remove(id)
    return
  }

  notifications = notifications.map((item) =>
    item.id === id ? { ...item, isClosing: true } : item,
  )

  // Анимация занимает 280 мс, затем удаляем карточку.
  timers.set(
    id,
    setTimeout(() => remove(id), 300),
  )

  emit()
}

export const notificationStore = {
  subscribe(listener) {
    listeners.add(listener)

    return () => listeners.delete(listener)
  },

  getSnapshot() {
    return notifications
  },

  show({ type = 'success', messageKey, description = '', duration = 8000 }) {
    const id = ++nextId

    notifications = [
      ...notifications,
      {
        id,
        type,
        messageKey,
        description,
        isClosing: false,
      },
    ]

    timers.set(
      id,
      setTimeout(() => dismiss(id), duration),
    )

    emit()

    return id
  },

  dismiss,
}
