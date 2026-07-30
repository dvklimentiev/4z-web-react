import DatasetProxy from '../data/DatasetProxy'

const DEFAULT_PERIOD = 6 * 60 * 60 * 1000

function objectOrEmpty(value) {
  if (value && typeof value === 'object' && !Array.isArray(value)) {
    return value
  }

  if (typeof value !== 'string' || !value.trim()) {
    return {}
  }

  try {
    const parsed = JSON.parse(value)

    return parsed && typeof parsed === 'object' && !Array.isArray(parsed)
      ? parsed
      : {}
  } catch {
    return {}
  }
}

function numberOrDefault(value, fallback) {
  const number = Number(value)

  return Number.isFinite(number) ? number : fallback
}

function getValidDate(value) {
  if (!value) {
    return null
  }

  const date =
    value instanceof Date ? value : new Date(String(value).replace(' ', 'T'))

  return Number.isNaN(date.getTime()) ? null : date
}

function formatDate(value) {
  const date = getValidDate(value)

  if (!date) {
    return null
  }

  const pad = (number, length = 2) => String(number).padStart(length, '0')

  return (
    `${date.getFullYear()}-${pad(date.getMonth() + 1)}-${pad(date.getDate())} ` +
    `${pad(date.getHours())}:${pad(date.getMinutes())}:${pad(date.getSeconds())}.` +
    pad(date.getMilliseconds(), 3)
  )
}

export default class DatasetProxyJSONDecoder {
  static parse(value, now = new Date()) {
    const data = objectOrEmpty(value)
    const proxy = new DatasetProxy()

    const finishDate = getValidDate(now) ?? new Date()
    const startDate = new Date(finishDate.getTime() - DEFAULT_PERIOD)

    const level = Number(data.level)
    const page = numberOrDefault(data.page, 0)
    const offset = numberOrDefault(data.offset, 100)

    proxy.ids = Array.isArray(data.ids) ? [...data.ids] : []
    proxy.names = Array.isArray(data.names) ? [...data.names] : []
    proxy.values = data.values ?? null

    proxy.level = [0, 1, 2].includes(level) ? level : 1
    proxy.aggregate =
      typeof data.aggregate === 'string' && data.aggregate
        ? data.aggregate
        : 'AVG'

    proxy.frequency = numberOrDefault(data.frequency, 0.5)

    proxy.dateStart = formatDate(data.dateStart) ?? formatDate(startDate)
    proxy.dateFinish = formatDate(data.dateFinish) ?? formatDate(finishDate)

    proxy.sort = data.sort ?? null
    proxy.page = Math.max(0, Math.trunc(page))
    proxy.offset = offset > 0 ? Math.trunc(offset) : 100
    proxy.where = data.where ?? null

    return proxy
  }
}
