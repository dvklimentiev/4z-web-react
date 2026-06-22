import Enum from 'Lib/enum'

const VDistributeDirection = new (class extends Enum {
    constructor() {
        super()
        this.DIRECTION_LEFT = "LEFT"
        this.DIRECTION_TOP = "TOP"
        this.DIRECTION_RIGHT = "RIGHT"
        this.DIRECTION_BOTTOM = "BOTTOM"
        this.DIRECTION_VERTICAL = "VERTICAL"
        this.DIRECTION_HORIZONTAL = "HORIZONTAL"
    }
})

export default VDistributeDirection