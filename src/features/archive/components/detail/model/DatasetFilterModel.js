import DatasetProxy from '../../../model/data/DatasetProxy'

const MAX_PERIOD = 6 * 60 * 60 * 1000

const LEVEL_PERIODS = {
  0: 31 * 24 * 60 * 60 * 1000,
  1: 365 * 24 * 60 * 60 * 1000,
  2: 3 * 365 * 24 * 60 * 60 * 1000,
}

function validateProxy(proxy) {
  if (!(proxy instanceof DatasetProxy)) {
    throw new Error('Dataset filter requires a DatasetProxy.')
  }
}

function normalizeLevel(value) {
  const level = Number(value)

  return Object.prototype.hasOwnProperty.call(LEVEL_PERIODS, level) ? level : 1
}

function parseDate(value) {
  if (!value) {
    return null
  }

  const date = new Date(String(value).replace(' ', 'T'))

  return Number.isNaN(date.getTime()) ? null : date
}

function formatDate(date) {
  const pad = (value) => String(value).padStart(2, '0')

  return (
    `${date.getFullYear()}-` +
    `${pad(date.getMonth() + 1)}-` +
    `${pad(date.getDate())}T` +
    `${pad(date.getHours())}:` +
    `${pad(date.getMinutes())}:` +
    `${pad(date.getSeconds())}`
  )
}

function getParts(value) {
  const date = parseDate(value)

  if (!date) {
    return {
      date: '',
      time: '',
    }
  }

  const formatted = formatDate(date)

  return {
    date: formatted.slice(0, 10),
    time: formatted.slice(11, 19),
  }
}

function combinePart(value, part, nextValue, defaultTime) {
  const current = getParts(value)

  const date = part === 'date' ? nextValue : current.date

  const time = part === 'date' ? defaultTime : nextValue

  if (!date) {
    return null
  }

  return parseDate(`${date}T${time || defaultTime}`)
}

function clampDate(date, minimum, maximum) {
  if (date < minimum) {
    return new Date(minimum)
  }

  if (date > maximum) {
    return new Date(maximum)
  }

  return date
}

export default class DatasetFilterModel {
  constructor({ getNow = () => new Date() } = {}) {
    if (typeof getNow !== 'function') {
      throw new Error('Dataset filter clock is invalid.')
    }

    this.getNow = getNow
  }

  createNow() {
    const value = this.getNow()

    const date =
      value instanceof Date ? new Date(value.getTime()) : new Date(value)

    if (Number.isNaN(date.getTime())) {
      throw new Error('Dataset filter clock returned an invalid date.')
    }

    return date
  }

  getState(proxy) {
    validateProxy(proxy)

    const level = normalizeLevel(proxy.level)
    const now = this.createNow()

    const minimum = new Date(now.getTime() - LEVEL_PERIODS[level])

    return {
      level,
      start: getParts(proxy.dateStart),
      finish: getParts(proxy.dateFinish),
      dateMin: formatDate(minimum).slice(0, 10),
      dateMax: formatDate(now).slice(0, 10),

      page: Math.max(0, Math.trunc(Number(proxy.page) || 0)),
    }
  }

  changeStart(proxy, part, value) {
    validateProxy(proxy)

    const now = this.createNow()
    const level = normalizeLevel(proxy.level)

    const minimum = new Date(now.getTime() - LEVEL_PERIODS[level])

    const date = combinePart(proxy.dateStart, part, value, '00:00:00')

    if (!date) {
      return null
    }

    return {
      dateStart: formatDate(clampDate(date, minimum, now)),
    }
  }

  changeFinish(proxy, part, value) {
    validateProxy(proxy)

    const now = this.createNow()
    const level = normalizeLevel(proxy.level)

    const minimum = new Date(now.getTime() - LEVEL_PERIODS[level])

    const date = combinePart(proxy.dateFinish, part, value, '23:59:59')

    if (!date) {
      return null
    }

    return {
      dateFinish: formatDate(clampDate(date, minimum, now)),
    }
  }

  changeLevel(proxy, value) {
    validateProxy(proxy)

    const level = normalizeLevel(value)
    const now = this.createNow()

    const minimum = new Date(now.getTime() - LEVEL_PERIODS[level])

    const start = parseDate(proxy.dateStart)
    const finish = parseDate(proxy.dateFinish)

    const isPeriodInvalid =
      !start ||
      !finish ||
      start < minimum ||
      finish > now ||
      start >= finish ||
      finish.getTime() - start.getTime() > MAX_PERIOD

    if (!isPeriodInvalid) {
      return {
        level,
      }
    }

    return {
      level,
      dateStart: formatDate(new Date(now.getTime() - MAX_PERIOD)),
      dateFinish: formatDate(now),
    }
  }
}
