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

function stringOrNull(value) {
  if (typeof value !== 'string') {
    return null
  }

  const normalized = value.trim()

  return normalized || null
}

export default class MalfunctionFilter {
  constructor(data = {}) {
    this.unit = null
    this.parent = null
    this.component = null
    this.part = null
    this.type = null
    this.source = null
    this.level = null
    this.state = null
    this.dateStart = null
    this.dateFinish = null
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
    this.parent = numberOrNull(value.parent)
    this.component = numberOrNull(value.component)
    this.part = numberOrNull(value.part)
    this.type = numberOrNull(value.type)
    this.source = numberOrNull(value.source)
    this.level = numberOrNull(value.level)
    this.state = stringOrNull(value.state)
    this.dateStart = dateOrNull(value.dateStart)
    this.dateFinish = dateOrNull(value.dateFinish)
    this.search = stringOrNull(value.search)
    this.sort = stringOrNull(value.sort)

    this.page = Number.isInteger(value.page) && value.page >= 0 ? value.page : 0
  }

  get data() {
    return Object.fromEntries(
      Object.entries(this).filter(([, value]) => value !== null),
    )
  }
}
