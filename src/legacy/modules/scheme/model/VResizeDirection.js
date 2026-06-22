import Enum from 'Lib/enum'

const VResizeDirection = new (class extends Enum {
  constructor() {
    super()
    this.DIRECTION_WITHOUT      =   "without"
    this.DIRECTION_LEFT_TOP     =   "top-left"
    this.DIRECTION_TOP          =   "top-center"
    this.DIRECTION_RIGHT_TOP    =   "top-right"
    this.DIRECTION_RIGHT        =   "right-center"

    this.DIRECTION_RIGHT_BOTTOM =   "bottom-right"
    this.DIRECTION_BOTTOM       =   "bottom-center"
    this.DIRECTION_LEFT_BOTTOM  =   "bottom-left"
    this.DIRECTION_LEFT         =   "left-center"
    
    Object.freeze(this)
  }
})()
export default VResizeDirection