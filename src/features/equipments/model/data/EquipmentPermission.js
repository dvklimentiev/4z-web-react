export default class EquipmentPermission {
  constructor() {
    this.id = null
    this.userId = null
    this.equipmentId = null

    Object.seal(this)
  }
}
