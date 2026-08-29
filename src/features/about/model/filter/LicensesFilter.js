export default class LicensesFilter {
  constructor(data = {}) {
    this.unitId = data.unitId ?? null
    this.type = data.type ?? null
    this.currentOnly = data.currentOnly ?? false

    Object.seal(this)
  }
}
