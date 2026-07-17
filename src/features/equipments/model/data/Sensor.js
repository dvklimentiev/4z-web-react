export default class Sensor {
  constructor() {
    this.id = null
    this.ownerId = null
    this.address = ''
    this.manufacturer = ''
    this.firmware = ''
    this.logo = ''
    this.number = null
    this.equipmentId = null
    this.uin = ''
    this.permission = null
    this.dateMade = null
    this.dateActivated = null
    this.dateDistributed = null
    this.name = ''
    this.errors = 0

    Object.seal(this)
  }

  get isError() {
    return this.errors > 0
  }
}
