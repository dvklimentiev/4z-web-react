import Enum from 'Lib/enum'

const VCommandStates = new (class extends Enum {
  constructor() {
    super()
    this.STATE_PENDING           =   "STATE_PENDING"
    this.STATE_BEGINNING         =   "STATE_BEGINNING"
    this.STATE_EXECUTING         =   "STATE_EXECUTING"
    this.STATE_COMMITTED         =   "STATE_COMMITTED"
    this.STATE_IDLE              =   "STATE_IDLE"
    this.STATE_ERROR             =   "STATE_ERROR"
    this.STATE_CANCELLED         =   "STATE_CANCELLED"
    this.STATE_ROLLBACK          =   "STATE_ROLLBACK"
    
    Object.freeze(this)
  }
})()
export default VCommandStates