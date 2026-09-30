import { GMain } from '../../../helpers/ui/index.js'
import EventEmitter from '@/lib/dispatcher/EventEmitter.js'

const DEFAULT_REQUEST_TIMEOUT = 15000

class AJRequest {
  constructor(type, data) {
    let _func = 'func.' + GMain.uniqid()
    this.listener = _func
    this.type = type
    this.data = data
  }
}

export default class AJWSQuery {
  constructor(ws) {
    let _bound = this
    _bound.ws = ws
    _bound.listeners = {}
    _bound.events = new EventEmitter()
    _bound._requestTimeout = DEFAULT_REQUEST_TIMEOUT
    _bound.on = function (event, listener) {
      _bound.events.on(event, listener)
    }
    _bound.emit = function (event, data) {
      _bound.events.emit(event, data)
    }
    _bound.on('response', function (_res) {
      if (typeof _bound.onresponse === 'function') _bound.onresponse(_res)
    })
    _bound.onresponse = function (_res) {
      _bound.executeOnce(_res.listener, _res)
    }
  }
  executeOnce(_func, data) {
    if (typeof this.listeners[_func] === 'function') this.listeners[_func](data)
    delete this.listeners[_func]
  }
  query(type, data, callback) {
    let _bound = this
    let request = new AJRequest(type, data)

    _bound.request(request).then(
      (data) => {
        if (typeof callback === 'function') callback(data)
      },
      (err) => {
        if (typeof callback === 'function') callback(err)
      },
    )
  }
  queryWithTimeOut(type, data, timeout, callback) {
    let _bound = this
    let request = new AJRequest(type, data)

    _bound.requestWithTimeOut(request, timeout).then(
      (data) => {
        if (typeof callback === 'function') callback(data)
      },
      (err) => {
        if (typeof callback === 'function') callback(err)
      },
    )
  }
  setBeforeRequest(handler) {
    this.beforeRequest = handler
  }

  async requestWithTimeOut(request, timeout) {
    const connector = this

    try {
      if (typeof connector.beforeRequest === 'function') {
        await connector.beforeRequest(request)
      }

      if (!connector.ws.isAvailable) {
        const error = new Error('Соединение с сервером недоступно')
        error.code = 'WS_DISCONNECTED'
        throw error
      }
    } catch (error) {
      return {
        type: 'response',
        listener: request.listener,
        error: {
          code: error?.code || 'CLIENT_REQUEST_FAILED',
          message: error?.message || 'Не удалось подготовить запрос',
        },
      }
    }

    if (!(typeof timeout === 'number' && timeout > 0)) {
      timeout = connector._requestTimeout
    }

    return new Promise((resolve, reject) => {
      const timerId = setTimeout(() => {
        delete connector.listeners[request.listener]
        reject(null)
      }, timeout)

      connector.listeners[request.listener] = (response) => {
        clearTimeout(timerId)
        resolve(response)
      }

      connector.ws.send(request)
    })
  }
  request(request) {
    let _bound = this
    return _bound.requestWithTimeOut(request, _bound._requestTimeout)
  }
  get isAvailable() {
    return this.ws.isAvailable
  }
}
