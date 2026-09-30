import {
  ajwsx,
  wssConnection,
} from '../../legacy/core/networkLayer/wss/index.js'
import PersistentWebSocketDelegate from '../../legacy/core/networkLayer/wss/PersistentWebSocketDelegate.js'

const DEFAULT_TIMEOUT = 15000

const eventListeners = new Map()
let delegateInitialized = false
let requestPreparation = null
const connectionListeners = new Set()

function notifyConnectionState(state) {
  connectionListeners.forEach((callback) => callback(state))
}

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
      openWaiters.delete(waiter)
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
    notifyConnectionState('open')
  }

  onClose() {
    notifyConnectionState('closed')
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

  delegateInitialized = true

  ajwsx.setBeforeRequest(async (request) => {
    const prepare = requestPreparation
    await waitForWsOpen()

    // Сам вход не должен ждать восстановления авторизации.
    if (request.type === 'user.signIn') {
      return
    }

    if (prepare !== requestPreparation) {
      const error = new Error('Раздел приложения изменился')
      error.code = 'REQUEST_CANCELLED'
      throw error
    }

    if (prepare) {
      await prepare(request)
    }
  })

  wssConnection.setDelegate(new WsClientDelegate())

  if (wssConnection.isAvailable) {
    wssConnection.delegate.onOpen()
  } else if (wssConnection.isClosed) {
    wssConnection.delegate.onClose()
  }
}

export async function wsQuery(type, data, timeout = DEFAULT_TIMEOUT) {
  ensureDelegate()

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

export function setWsRequestPreparation(handler) {
  requestPreparation = handler
  ensureDelegate()
}

export function subscribeWsConnection(callback) {
  ensureDelegate()
  connectionListeners.add(callback)

  callback(wssConnection.isAvailable ? 'open' : 'closed')

  return () => {
    connectionListeners.delete(callback)
  }
}
