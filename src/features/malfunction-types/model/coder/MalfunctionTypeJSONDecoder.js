import MalfunctionType from '../data/MalfunctionType'

function numberOrNull(value) {
  if (value === null || value === undefined || value === '') {
    return null
  }

  const number = Number(value)

  return Number.isFinite(number) ? number : null
}

export default class MalfunctionTypeJSONDecoder {
  static parse(data) {
    if (!data || typeof data !== 'object') {
      throw new Error('Invalid malfunction type data.')
    }

    const type = new MalfunctionType()

    type.id = numberOrNull(data.id)
    type.unit = numberOrNull(data.unit)
    type.name = typeof data.name === 'string' ? data.name : ''
    type.description =
      typeof data.description === 'string' ? data.description : ''
    type.component = numberOrNull(data.component)
    type.level = numberOrNull(data.level)
    type.deleted = Boolean(data.deleted)

    return type
  }
}
