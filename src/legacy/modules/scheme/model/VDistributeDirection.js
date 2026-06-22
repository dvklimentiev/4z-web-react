import Enum from 'Lib/enum'

const VDistributeDirection = new (class extends Enum {
  constructor() {
    super()
    this.DIRECTION_VERTICAL = "VERTICAL"
    this.DIRECTION_HORIZONTAL = "HORIZONTAL"
    }
})
    
export default VDistributeDirection
