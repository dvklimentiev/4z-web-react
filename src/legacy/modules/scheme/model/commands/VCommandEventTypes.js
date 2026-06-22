import Enum from 'Lib/enum'

const VCommandEventTypes = new (class extends Enum {
  constructor() {
    super()
    this.EVENT_CHANGE_STATE     =   "change"
    Object.freeze(this)
  }
})()
export default VCommandTypes
