export default class DatasetProxy {
  constructor() {
    this.ids = []
    this.names = []
    this.values = null

    this.level = 1
    this.aggregate = 'AVG'
    this.frequency = 0.5

    this.dateStart = null
    this.dateFinish = null

    this.sort = null
    this.page = 0
    this.offset = 100
    this.where = null

    Object.seal(this)
  }
}
