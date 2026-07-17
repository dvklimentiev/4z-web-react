export default class EquipmentsFilter {
  constructor(data = {}) {
    this.id = data.id ?? null
    this.dateStart = data.dateStart ?? null
    this.dateFinish = data.dateFinish ?? null
    this.unit = data.unit ?? null
    this.owned = data.owned ?? null
    this.search = data.search ?? null
    this.page = data.page ?? 0

    Object.seal(this)
  }
}
