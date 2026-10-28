export default class MalfunctionType {
  constructor() {
    this.id = null
    this.unit = null
    this.name = ''
    this.description = ''
    this.component = null
    this.level = null
    this.deleted = false

    Object.seal(this)
  }
}
