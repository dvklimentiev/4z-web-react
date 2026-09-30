import {
  subscribeWsEvent,
  subscribeWsConnection,
} from '../../../../shared/api/wsClient'

function createVideoError(code, message) {
  const error = new Error(message)
  error.code = String(code)
  return error
}

function getResponseError(response) {
  if (response === null || response === undefined) {
    return createVideoError('timeout', 'Video signaling request timed out.')
  }

  if (response instanceof Error) {
    return createVideoError(
      response.code ?? 'connection',
      'Unable to send video signaling request.',
    )
  }

  const payload = response.responseData ?? response
  const serverError = response.error ?? payload?.error

  if (serverError || response.ok === false || payload?.ok === false) {
    const message =
      typeof serverError === 'string' ? serverError : serverError?.message

    const code =
      serverError?.code ??
      (message === 'Target not found' ? 'targetNotFound' : 'signaling')

    return createVideoError(code, 'Video signaling request failed.')
  }

  // Совместимость с фактическим ответом тестового сервера:
  // envelope без ошибки и без responseData.
  // Готовность видео подтверждается последующими событиями.
  const isEmptyAcknowledgement =
    response.type === 'response' &&
    typeof response.listener === 'string' &&
    response.listener.length > 0 &&
    response.error === null &&
    !Object.hasOwn(response, 'responseData')

  if (isEmptyAcknowledgement) {
    return null
  }

  if (payload?.ok !== true) {
    return createVideoError('format', 'Unexpected video signaling response.')
  }

  return null
}

function validateCallback(callback) {
  if (typeof callback !== 'function') {
    throw new Error('Video signaling callback is required.')
  }
}

export default class VideoSignalingRemoteAPI {
  constructor(connector) {
    if (!connector || typeof connector.query !== 'function') {
      throw new Error('Invalid video signaling connector.')
    }

    this.connector = connector
  }

  checkConnection(callback) {
    validateCallback(callback)

    if (!this.connector.isAvailable) {
      callback(createVideoError('connection', 'WebSocket is not connected.'))
      return false
    }

    return true
  }

  invite({ from, target, camera }, callback) {
    if (!this.checkConnection(callback)) {
      return
    }

    this.connector.query(
      'video.invite',
      { from, target, camera },
      (response) => {
        callback(getResponseError(response))
      },
    )
  }

  answer({ from, target, sdp }, callback) {
    if (!this.checkConnection(callback)) {
      return
    }

    this.connector.query('video.answer', { from, target, sdp }, (response) => {
      callback(getResponseError(response))
    })
  }

  subscribeOffer(callback) {
    validateCallback(callback)

    return subscribeWsEvent('video.offer', (event) => {
      callback(event?.data)
    })
  }

  subscribeCandidate(callback) {
    validateCallback(callback)

    return subscribeWsEvent('video.candidate', (event) => {
      callback(event?.data)
    })
  }

  subscribeConnection(callback) {
    validateCallback(callback)

    return subscribeWsConnection(callback)
  }
}
