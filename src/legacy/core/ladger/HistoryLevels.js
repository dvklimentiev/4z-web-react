import Enum from 'Lib/enum'

const HistoryLevels = new (class extends Enum {
  constructor() {
    super()
    this.CURRENT = 0
    this.MEDIUM = 1
    this.LONG = 2
    Object.freeze(this)
  }
})()

export default HistoryLevels
