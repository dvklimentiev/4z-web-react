export default class Malfunction {
  constructor() {
    this.id = null
    this.part = null
    this.name = ''
    this.description = ''
    this.level = null
    this.unit = null
    this.component = null
    this.parent = null
    this.date = null
    this.type = null
    this.source = null
    this.message = null
    this.state = null

    Object.seal(this)
  }

  get attributes() {
    const attributes = { ...this }

    delete attributes.id

    return attributes
  }
}
