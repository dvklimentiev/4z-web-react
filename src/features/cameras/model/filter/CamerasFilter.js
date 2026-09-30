function optionalId(value, field) {
  if (value === null || value === undefined || value === '') {
    return null
  }

  const id = Number(value)

  if (!Number.isInteger(id) || id <= 0) {
    throw new Error(`Invalid camera filter: ${field}.`)
  }

  return id
}

export default class CamerasFilter {
  constructor(data = {}) {
    this.unit = optionalId(data.unit, 'unit')
    this.equipment = optionalId(data.equipment, 'equipment')

    this.search = typeof data.search === 'string' ? data.search.trim() : ''

    this.sort = typeof data.sort === 'string' ? data.sort.trim() : ''

    this.page = data.page ?? 0
    this.enabled = null

    if (!Number.isInteger(this.page) || this.page < 0) {
      throw new Error('Invalid camera filter: page.')
    }

    if (data.enabled !== null && data.enabled !== undefined) {
      if ([true, 1, '1'].includes(data.enabled)) {
        this.enabled = 1
      } else if ([false, 0, '0'].includes(data.enabled)) {
        this.enabled = 0
      } else {
        throw new Error('Invalid camera filter: enabled.')
      }
    }

    Object.seal(this)
  }

  get data() {
    const request = {
      page: this.page,
    }

    if (this.unit !== null) {
      request.unit = this.unit
    }

    if (this.equipment !== null) {
      request.equipment = this.equipment
    }

    if (this.enabled !== null) {
      request.enabled = this.enabled
    }

    if (this.search) {
      request.search = this.search
    }

    if (this.sort) {
      request.sort = this.sort
    }

    return request
  }
}
