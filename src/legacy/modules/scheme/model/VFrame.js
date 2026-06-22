import VPoint from "./VPoint"

export default class VFrame {
  static from(obj) {
    let bundle = this
    return new bundle(
      'x' in obj ? obj.x : 0,
      'y' in obj ? obj.y : 0,
      'width' in obj ? obj.width : 0,
      'height' in obj ? obj.height : 0
    )
  }
  constructor(x, y, width, height) {
    this.x        = isNaN(parseFloat(x)) ? 0.0 : parseFloat(x)
    this.y        = isNaN(parseFloat(y)) ? 0.0 : parseFloat(y)
    this.width    = isNaN(parseFloat(width)) ? 0.0 : parseFloat(width)
    this.height   = isNaN(parseFloat(height)) ? 0.0 : parseFloat(height)
  }
  get data() {
    return {
      x: this.x,
      y: this.y,
      width: this.width,
      height: this.height
    }
  }
  get top() {
      return this.y
  }
  get left() {
      return this.x
  }
  get right() {
      return this.x + this.width
  }
  get bottom() {
     return this.y + this.height
  }
  get centerX() {
    return (this.left + this.right)/2
  }
  get centerY() {
    return (this.top + this.bottom)/2
  }
  get point() {
    return new VPoint(this.x, this.y)
  }
  set point(val) {
    if(!(val instanceof VPoint)) return
    this.x = val.x
    this.y = val.y 
  }
}
