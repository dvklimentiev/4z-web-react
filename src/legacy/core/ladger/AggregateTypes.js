import Enum from 'Lib/enum'

const AggregateTypes = new (class extends Enum {
  constructor() {
    super()
    this.CURRENT = 'CURRENT'
    this.AVG = 'AVG'
    this.MAX = 'MAX'
    this.MIN = 'MIN'
    this.DIFF = 'DIFF'
    Object.freeze(this)
  }
})()
export default AggregateTypes