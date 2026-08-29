function numberOrNull(value) {
  if (value === null || value === undefined || value === '') {
    return null
  }

  const number = Number(value)

  return Number.isFinite(number) ? number : null
}

function stringOrNull(value) {
  if (typeof value !== 'string') {
    return null
  }

  const normalized = value.trim()

  return normalized || null
}

export default class MalfunctionTypeFilter {
  constructor(data = {}) {
    this.unit = null
    this.component = null
    this.level = null
    this.search = null
    this.sort = null
    this.page = 0

    Object.seal(this)

    if (data && typeof data === 'object') {
      this.data = data
    }
  }

  set data(value) {
    this.unit = numberOrNull(value.unit)
    this.component = numberOrNull(value.component)
    this.level = numberOrNull(value.level)
    this.search = stringOrNull(value.search)
    this.sort = stringOrNull(value.sort)

    this.page = Number.isInteger(value.page) && value.page >= 0 ? value.page : 0
  }

  get data() {
    return { ...this }
  }
}
