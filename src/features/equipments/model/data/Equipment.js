export default class Equipment {
  constructor() {
    this.id = null
    this.uid = null
    this.unitId = null
    this.unitName = ''
    this.modelId = null
    this.modelName = ''
    this.name = ''
    this.kind = null
    this.isPortable = false
    this.location = ''
    this.dateMade = null
    this.dateDistributed = null
    this.dateActivated = null
    this.enabled = false
    this.description = ''
    this.docs = ''
    this.deleted = false
    this.errors = 0
    this.ownerId = null
    this.permission = null
    this.schemaId = null
    this.operatingTime = null

    Object.seal(this)
  }

  get isError() {
    return this.errors > 0
  }
}
