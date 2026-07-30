export default class DatasetsFilter {
  constructor(data = {}) {
    this.id = data.id ?? null
    this.dateStart = data.dateStart ?? null
    this.dateFinish = data.dateFinish ?? null
    this.unit = data.unit ?? null
    this.search = data.search ?? null
    this.page = data.page ?? 0

    Object.seal(this)
  }
}
