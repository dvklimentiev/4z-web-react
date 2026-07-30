export default class EquipmentTreeItem {
  constructor() {
    this.id = null
    this.parent = null
    this.name = ''
    this.description = ''
    this.type = null

    Object.seal(this)
  }
}
