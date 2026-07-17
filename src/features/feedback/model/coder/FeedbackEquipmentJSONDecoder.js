'use strict'
import FeedbackEquipment from '../data/FeedbackEquipment'

export default class FeedbackEquipmentJSONDecoder {
  static parse(o) {
    let equipment = new FeedbackEquipment()
    if (!(o instanceof Object)) throw new Error('Illigal attribute type')
    equipment.id = typeof o?.id == 'number' ? o.id : null
    equipment.name = typeof o?.name == 'string' ? o.name : null
    equipment.description =
      typeof o?.description == 'string' ? o.description : null
    return equipment
  }
}
