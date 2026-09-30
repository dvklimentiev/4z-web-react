import CamerasFilter from '../filter/CamerasFilter'
import CameraJSONDecoder from '../coder/CameraJSONDecoder'

function validateCallback(callback) {
  if (typeof callback !== 'function') {
    throw new Error('Camera callback is required.')
  }
}

function parseCameraId(value) {
  if (typeof value !== 'number' && typeof value !== 'string') {
    throw new Error('Invalid camera id.')
  }

  const id = Number(value)

  if (!Number.isSafeInteger(id) || id <= 0) {
    throw new Error('Invalid camera id.')
  }

  return id
}

export default class CamerasManager {
  constructor(remoteAPI) {
    if (!remoteAPI || typeof remoteAPI.find !== 'function') {
      throw new Error('Invalid cameras remote API.')
    }

    this.remoteAPI = remoteAPI
  }

  find(filter, callback) {
    if (!(filter instanceof CamerasFilter)) {
      throw new Error('Camera filter must be a CamerasFilter.')
    }

    if (typeof callback !== 'function') {
      throw new Error('Camera list callback is required.')
    }

    this.remoteAPI.find(filter.data, (error, rows) => {
      if (error) {
        callback(error, null)
        return
      }

      let cameras

      try {
        if (!Array.isArray(rows)) {
          throw new Error('Camera list must be an array.')
        }

        cameras = rows.map((row) => CameraJSONDecoder.parse(row))
      } catch {
        const decodeError = new Error('Invalid camera list data.')
        decodeError.code = 'format'

        callback(decodeError, null)
        return
      }

      callback(null, cameras)
    })
  }

  get(cameraId, callback) {
    validateCallback(callback)
    const id = parseCameraId(cameraId)

    this.remoteAPI.get(id, (error, data) => {
      if (error) {
        callback(error, null)
        return
      }

      let profile

      try {
        const camera = CameraJSONDecoder.parse(data)

        if (camera.id !== id) {
          throw new Error('Unexpected camera id.')
        }

        profile = {
          camera,
          login: typeof data.login === 'string' ? data.login : '',
        }
      } catch {
        const decodeError = new Error('Invalid camera profile data.')
        decodeError.code = 'format'

        callback(decodeError, null)
        return
      }

      callback(null, profile)
    })
  }

  create(attributes, callback) {
    validateCallback(callback)

    this.remoteAPI.create(attributes, (error, result) => {
      if (error) {
        callback(error, null)
        return
      }

      callback(null, result.insertId)
    })
  }

  update(cameraId, attributes, callback) {
    validateCallback(callback)
    const id = parseCameraId(cameraId)

    this.remoteAPI.update(id, attributes, (error, result) => {
      if (error) {
        callback(error, null)
        return
      }

      callback(null, result.affectedRows)
    })
  }
}
