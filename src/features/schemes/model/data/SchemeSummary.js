export default class SchemeSummary {
  constructor() {
    this.id = null
    this.parent = null
    this.name = ''
    this.description = ''

    Object.seal(this)
  }
}
