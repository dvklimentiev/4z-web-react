const DEFAULT_TIMEOUT = 15000

let socket = null
let socketPromise = null
const listeners = new Map()
const eventListeners = new Map()

function createListenerId() {
  return `func.${Date.now()}_${Math.random().toString(16).slice(2)}`
}

function getSocket() {
  if (socket?.readyState === WebSocket.OPEN) {
    return Promise.resolve(socket)
  }

  if (socketPromise) {
    return socketPromise
  }

  socketPromise = new Promise((resolve, reject) => {
    const nextSocket = new WebSocket(import.meta.env.VITE_WS_URL)
    socket = nextSocket

    nextSocket.addEventListener(
      'open',
      () => {
        socketPromise = null
        resolve(nextSocket)
      },
      { once: true },
    )

    nextSocket.addEventListener('message', (message) => {
      const event = message.data ? JSON.parse(message.data) : {}

      if (event.type === 'response' && event.listener) {
        const callback = listeners.get(event.listener)

        if (callback) {
          callback(event)
          listeners.delete(event.listener)
        }
      }
      const callbacks = eventListeners.get(event.type)

      callbacks?.forEach((callback) => callback(event))
    })

    nextSocket.addEventListener(
      'error',
      () => {
        socketPromise = null

        if (socket === nextSocket) {
          socket = null
        }

        reject(new Error('Ошибка подключения к серверу'))
      },
      { once: true },
    )

    nextSocket.addEventListener('close', () => {
      socketPromise = null

      if (socket === nextSocket) {
        socket = null
      }
    })
  })

  return socketPromise
}

export async function wsQuery(type, data, timeout = DEFAULT_TIMEOUT) {
  const ws = await getSocket()
  const listener = createListenerId()

  const request = {
    listener,
    type,
    data,
  }

  return new Promise((resolve, reject) => {
    const timer = setTimeout(() => {
      listeners.delete(listener)
      reject(new Error('Превышено время ожидания ответа'))
    }, timeout)

    listeners.set(listener, (response) => {
      clearTimeout(timer)
      resolve(response)
    })

    ws.send(JSON.stringify(request))
  })
}

export function subscribeWsEvent(type, callback) {
  if (!eventListeners.has(type)) {
    eventListeners.set(type, new Set())
  }

  eventListeners.get(type).add(callback)

  return () => {
    const callbacks = eventListeners.get(type)

    callbacks?.delete(callback)

    if (!callbacks?.size) {
      eventListeners.delete(type)
    }
  }
}
