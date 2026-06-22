import Enum from 'Lib/enum'

const AllocationType = new (class extends Enum {
  constructor() {
    super()
    this.COVER = 0
    this.SECANT = 1
    Object.freeze(this)
  }
})()

export default AllocationType