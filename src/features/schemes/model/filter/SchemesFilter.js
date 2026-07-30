export default class SchemesFilter {
  constructor(data = {}) {
    this.unit = data.unit ?? null
    this.dateStart = data.dateStart ?? null
    this.dateFinish = data.dateFinish ?? null
    this.search = data.search ?? null
    this.page = data.page ?? 0

    Object.seal(this)
  }
}
