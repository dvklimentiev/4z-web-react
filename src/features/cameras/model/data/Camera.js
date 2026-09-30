export default class Camera {
  constructor() {
    this.id = null

    this.unitId = null
    this.unitName = ''

    this.equipmentId = null
    this.equipmentName = ''

    this.name = ''
    this.ip = ''
    this.port = 554
    this.path = '/stream1'
    this.description = ''

    this.enabled = null
    this.createdAt = null
    this.updatedAt = null

    Object.seal(this)
  }
}
