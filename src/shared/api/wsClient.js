import {
  ajwsx,
  wssConnection,
} from '../../legacy/core/networkLayer/wss/index.js'
import PersistentWebSocketDelegate from '../../legacy/core/networkLayer/wss/PersistentWebSocketDelegate.js'

const DEFAULT_TIMEOUT = 15000

const eventListeners = new Map()
let delegateInitialized = false

const WS_OPEN_TIMEOUT = 15000

const openWaiters = new Set()

function resolveOpenWaiters() {
  openWaiters.forEach((resolve) => resolve())
  openWaiters.clear()
}

function waitForWsOpen(timeout = WS_OPEN_TIMEOUT) {
  ensureDelegate()

  if (wssConnection.isAvailable) {
    return Promise.resolve()
  }

  return new Promise((resolve, reject) => {
    const timeoutId = window.setTimeout(() => {
      openWaiters.delete(resolve)
      reject(new Error('WebSocket connection timeout'))
    }, timeout)

    const waiter = () => {
      window.clearTimeout(timeoutId)
      openWaiters.delete(waiter)
      resolve()
    }

    openWaiters.add(waiter)
  })
}

class WsClientDelegate extends PersistentWebSocketDelegate {
  onOpen() {
    resolveOpenWaiters()
  }

  onMessage(event) {
    if (event?.type === 'response' && event.listener) {
      ajwsx.emit('response', event)
    }

    const callbacks = eventListeners.get(event?.type)
    callbacks?.forEach((callback) => callback(event))
  }
}

function ensureDelegate() {
  if (delegateInitialized) {
    return
  }

  wssConnection.setDelegate(new WsClientDelegate())

  if (wssConnection.delegate && wssConnection.isAvailable) {
    wssConnection.delegate.onOpen()
  } else if (wssConnection.delegate && wssConnection.isClosed) {
    wssConnection.delegate.onClose()
  }

  delegateInitialized = true
}

export async function wsQuery(type, data, timeout = DEFAULT_TIMEOUT) {
  ensureDelegate()
  await waitForWsOpen()

  return new Promise((resolve, reject) => {
    ajwsx.queryWithTimeOut(type, data, timeout, (response) => {
      if (response === null) {
        reject(new Error('Превышено время ожидания ответа'))
        return
      }

      resolve(response)
    })
  })
}

export function subscribeWsEvent(type, callback) {
  ensureDelegate()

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
