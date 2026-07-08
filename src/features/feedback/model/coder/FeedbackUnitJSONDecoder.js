'use strict'
import FeedbackUnit from '../model/FeedbackUnit'

export default class FeedbackUnitJSONDecoder {
  static parse(o) {
    let unit = new FeedbackUnit()
    if (!(o instanceof Object)) throw new Error('Illigal attribute type')
    unit.id = typeof o?.id == 'number' ? o.id : null
    unit.name = typeof o?.name == 'string' ? o.name : null
    unit.fullname = typeof o?.fullname == 'string' ? o.fullname : null
    unit.email = typeof o?.email == 'string' ? o.email : null
    unit.inn = typeof o?.inn == 'string' ? o.inn : null
    unit.web = typeof o?.web == 'string' ? o.web : null
    
    return unit
  }
}