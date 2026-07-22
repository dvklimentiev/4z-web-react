'use strict'

export default class FeedbacksFilter {
  constructor(data) {
    let bundle = this
    bundle.dateStart = null
    bundle.dateFinish = null
    bundle.unit = null
    bundle.user = null
    bundle.equipment = null //RESERVE!
    bundle.sensor = null //RESERVE!
    bundle.level = null
    bundle.state = null
    bundle.search = null
    bundle.sort = null
    bundle.page = 0

    Object.seal(this)
    if (data instanceof Object) this.data = data
  }

  set data(value) {
    this.unit = typeof value.unit === 'number' ? value.unit : null
    this.user = typeof value.user === 'number' ? value.user : null
    this.equipment =
      typeof value.equipment === 'number' ? value.equipment : null //RESERVE!
    this.sensor = typeof value.sensor === 'number' ? value.sensor : null //RESERVE!
    this.level = typeof value.level === 'number' ? value.level : null
    this.state = typeof value.state === 'string' ? value.state : null

    if (value.dateStart instanceof Date) {
      this.dateStart = value.dateStart
    } else if (typeof value.dateStart === 'string' && value.dateStart.length) {
      this.dateStart = new Date(Date.parse(value.dateStart))
    } else {
      this.dateStart = null
    }

    if (value.dateFinish instanceof Date) {
      this.dateFinish = value.dateFinish
    } else if (
      typeof value.dateFinish === 'string' &&
      value.dateFinish.length
    ) {
      this.dateFinish = new Date(Date.parse(value.dateFinish))
    } else {
      this.dateFinish = null
    }

    this.search =
      typeof value.search === 'string' && value.search.length
        ? value.search
        : null
    this.sort =
      typeof value.sort === 'string' && value.sort.length ? value.sort : null
    this.page =
      typeof value.page === 'number' &&
      Number.isInteger(value.page) &&
      value.page >= 0
        ? value.page
        : 0
  }

  get data() {
    return { ...this }
  }
}
