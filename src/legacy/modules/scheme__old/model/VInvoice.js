import VTarget from "./VTarget"

export default class VInvoice {
    constructor(target, type, data) {
      let bundle = this
      bundle.target = target instanceof VTarget ? target : null
      bundle.type = typeof type == 'string' ? type: null
      bundle.data = data ? data : null
    }
  }