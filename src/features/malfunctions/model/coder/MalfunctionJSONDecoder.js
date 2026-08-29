import Malfunction from '../data/Malfunction'

function numberOrNull(value) {
  if (value === null || value === undefined || value === '') {
    return null
  }

  const number = Number(value)

  return Number.isFinite(number) ? number : null
}

function dateOrNull(value) {
  if (!value) {
    return null
  }

  const date = value instanceof Date ? value : new Date(value)

  return Number.isNaN(date.getTime()) ? null : date
}

export default class MalfunctionJSONDecoder {
  static parse(data) {
    if (!data || typeof data !== 'object') {
      throw new Error('Invalid malfunction data.')
    }

    const malfunction = new Malfunction()

    malfunction.id = numberOrNull(data.id)
    malfunction.part = numberOrNull(data.part)
    malfunction.name = typeof data.name === 'string' ? data.name : ''
    malfunction.description =
      typeof data.description === 'string' ? data.description : ''
    malfunction.level = numberOrNull(data.level)
    malfunction.unit = numberOrNull(data.unit)
    malfunction.component = numberOrNull(data.component)
    malfunction.parent = numberOrNull(data.parent)
    malfunction.date = dateOrNull(data.date)
    malfunction.type = numberOrNull(data.type)
    malfunction.source = numberOrNull(data.source)
    malfunction.message = data.message ?? null
    malfunction.state = typeof data.state === 'string' ? data.state : null

    return malfunction
  }
}
