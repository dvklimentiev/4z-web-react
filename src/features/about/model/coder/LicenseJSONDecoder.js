import License from '../data/License'

function numberOrNull(value) {
  if (value === null || value === undefined || value === '') {
    return null
  }

  const number = Number(value)

  return Number.isFinite(number) ? number : null
}

function dateOrNull(value) {
  if (value === null || value === undefined || value === '') {
    return null
  }

  const date =
    value instanceof Date ? new Date(value.getTime()) : new Date(value)

  return Number.isNaN(date.getTime()) ? null : date
}

export default class LicenseJSONDecoder {
  static parse(data) {
    if (!data || typeof data !== 'object' || Array.isArray(data)) {
      throw new Error('License data must be an object.')
    }

    const license = new License()

    license.id = numberOrNull(data.id)
    license.name = typeof data.name === 'string' ? data.name : ''
    license.type =
      typeof data.type === 'string' ? data.type.trim().toUpperCase() : null
    license.state = numberOrNull(data.state)

    license.createdAt = dateOrNull(data.create ?? data.createdAt)
    license.expiresAt = dateOrNull(data.expires_date ?? data.expiresAt)
    license.daysRemaining = numberOrNull(data.expires_day ?? data.daysRemaining)

    return license
  }
}
