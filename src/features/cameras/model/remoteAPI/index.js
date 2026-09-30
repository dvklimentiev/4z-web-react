import AJWSQuery from '@/core/networkLayer/wss/AJWSQuery'

function createCameraError(code, message) {
  const error = new Error(message)
  error.code = code
  return error
}

function getServerErrorCode(error) {
  if (error?.code !== null && error?.code !== undefined) {
    const code = Number(error.code)

    if (Number.isFinite(code)) {
      return code
    }
  }

  const message = typeof error === 'string' ? error : (error?.message ?? '')

  const match = String(message).match(/\[(\d+)\]/)

  return match ? Number(match[1]) : null
}

function readResponse(response, fallbackCode) {
  if (response === null || response === undefined) {
    return {
      error: createCameraError('timeout', 'Camera request timed out.'),
      payload: null,
    }
  }

  if (response instanceof Error) {
    return {
      error: createCameraError('connection', 'Unable to send camera request.'),
      payload: null,
    }
  }

  const payload = response.responseData ?? response
  const serverError = response.error ?? payload?.error

  if (serverError || response.ok === false || payload?.ok === false) {
    return {
      error: createCameraError(
        getServerErrorCode(serverError) ?? fallbackCode,
        'Camera request failed.',
      ),
      payload: null,
    }
  }

  return { error: null, payload }
}

export default class CamerasRemoteAPI {
  constructor(connector) {
    if (!(connector instanceof AJWSQuery)) {
      throw new Error('Invalid cameras AJWS connector.')
    }

    this.connector = connector
  }

  checkConnection(callback) {
    if (typeof callback !== 'function') {
      throw new Error('Camera callback is required.')
    }

    if (!this.connector.isAvailable) {
      callback(
        createCameraError('connection', 'WebSocket is not connected.'),
        null,
      )

      return false
    }

    return true
  }

  find(request, callback) {
    if (!this.checkConnection(callback)) {
      return
    }

    this.connector.query('video.cameras.find', request, (response) => {
      const { error, payload } = readResponse(response, 'load')

      if (error) {
        if (error.code === 302) {
          callback(null, [])
        } else {
          callback(error, null)
        }

        return
      }

      const rows = Array.isArray(payload) ? payload : payload?.data

      if (!Array.isArray(rows)) {
        callback(
          createCameraError('format', 'Unexpected camera list response.'),
          null,
        )
        return
      }

      callback(null, rows)
    })
  }

  get(id, callback) {
    if (!this.checkConnection(callback)) {
      return
    }

    this.connector.query('video.cameras.get', { id }, (response) => {
      const { error, payload } = readResponse(response, 'load')

      if (error) {
        callback(error, null)
        return
      }

      const camera = payload?.data ?? payload

      if (
        !camera ||
        typeof camera !== 'object' ||
        Array.isArray(camera) ||
        Number(camera.id) !== id
      ) {
        callback(
          createCameraError('format', 'Unexpected camera response.'),
          null,
        )
        return
      }

      callback(null, camera)
    })
  }

  create(attributes, callback) {
    if (!this.checkConnection(callback)) {
      return
    }

    this.connector.query('video.cameras.create', attributes, (response) => {
      const { error, payload } = readResponse(response, 'create')

      if (error) {
        callback(error, null)
        return
      }

      const result = payload?.data ?? payload
      const insertId = Number(result?.insertId)

      if (!Number.isSafeInteger(insertId) || insertId <= 0) {
        callback(
          createCameraError('format', 'Unexpected camera creation response.'),
          null,
        )
        return
      }

      callback(null, { insertId })
    })
  }

  update(id, attributes, callback) {
    if (!this.checkConnection(callback)) {
      return
    }

    this.connector.query(
      'video.cameras.update',
      { id, attr: attributes },
      (response) => {
        const { error, payload } = readResponse(response, 'update')

        if (error) {
          callback(error, null)
          return
        }

        const result = payload?.data ?? payload
        const rawAffectedRows = result?.affectedRows
        const affectedRows = Number(rawAffectedRows)

        if (
          rawAffectedRows === null ||
          rawAffectedRows === undefined ||
          rawAffectedRows === '' ||
          !Number.isSafeInteger(affectedRows) ||
          affectedRows < 0
        ) {
          callback(
            createCameraError('format', 'Unexpected camera update response.'),
            null,
          )
          return
        }

        callback(null, { affectedRows })
      },
    )
  }
}
