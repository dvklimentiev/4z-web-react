import {
  ajwsx,
  wssConnection,
} from '../../legacy/core/networkLayer/wss/index.js'
import PersistentWebSocketDelegate from '../../legacy/core/networkLayer/wss/PersistentWebSocketDelegate.js'

const DEFAULT_TIMEOUT = 15000

const eventListeners = new Map()
let delegateInitialized = false

class WsClientDelegate extends PersistentWebSocketDelegate {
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

export function wsQuery(type, data, timeout = DEFAULT_TIMEOUT) {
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
