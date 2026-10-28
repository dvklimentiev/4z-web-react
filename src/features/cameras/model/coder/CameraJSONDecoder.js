import Camera from '../data/Camera'

function positiveIntegerOrNull(value) {
  if (value === null || value === undefined || value === '') {
    return null
  }

  const number = Number(value)

  return Number.isInteger(number) && number > 0 ? number : null
}

function booleanOrNull(value) {
  if (value === true || value === 1 || value === '1') {
    return true
  }

  if (value === false || value === 0 || value === '0') {
    return false
  }

  return null
}

export default class CameraJSONDecoder {
  static parse(data) {
    if (!data || typeof data !== 'object' || Array.isArray(data)) {
      throw new Error('Invalid camera data.')
    }

    const id = positiveIntegerOrNull(data.id)

    if (id === null) {
      throw new Error('Invalid camera id.')
    }

    const camera = new Camera()

    camera.id = id
    camera.unitId = positiveIntegerOrNull(data.unit)
    camera.unitName = data.unit_name ?? ''

    camera.equipmentId = positiveIntegerOrNull(data.equipment)
    camera.equipmentName = data.equipment_name ?? ''

    camera.name = data.name ?? ''
    camera.ip = data.ip ?? ''
    camera.port = data.port == null ? 554 : Number(data.port)
    camera.path = data.path ?? '/stream1'
    camera.description = data.description ?? ''

    camera.enabled = booleanOrNull(data.enabled)
    camera.createdAt = data.createdAt ?? null
    camera.updatedAt = data.updatedAt ?? null

    return camera
  }
}
