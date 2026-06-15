export default class VTarget {
    constructor(id, name, type) {
      let bound = this
      bound.id = typeof id == "string" ? id : null
      bound.name = typeof name == "string" ? name : null
      bound.type = typeof type == "string" ? type : null
    }
  }