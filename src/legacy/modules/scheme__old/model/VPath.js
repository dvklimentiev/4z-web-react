export default class VPath {
  constructor(row, pos) {
    this.row = typeof row == "number" ? row : -1
    this.pos = typeof pos == "number" ? pos : -1
  }
  equal(path) {  //VPath
    return this.row == path.row && this.pos == path.pos
  }
}