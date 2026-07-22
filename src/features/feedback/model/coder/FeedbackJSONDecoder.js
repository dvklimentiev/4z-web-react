import Feedback from '../data/Feedback'
import FeedbackState from '../data/FeedbackState'
import FeedbackSensorJSONDecoder from './FeedbackSensorJSONDecoder'
import FeedbackUserJSONDecoder from './FeedbackUserJSONDecoder'
import FeedbackEquipmentJSONDecoder from './FeedbackEquipmentJSONDecoder'
import FeedbackUnitJSONDecoder from './FeedbackUnitJSONDecoder'

export default class FeedbackJSONDecoder {
  static parse(o) {
    let f = new Feedback()
    if (!(o instanceof Object)) throw new Error('Illigal attribute type')

    f.id = typeof o?.id == 'number' ? o.id : null
    if (o?.date instanceof Date) {
      f.date = o.date
    } else if (typeof o?.date == 'string') {
      f.date = new Date(Date.parse(o.date))
    } else {
      f.date = null
    }

    f.subject = typeof o?.subject == 'string' ? o.subject : null
    f.message = typeof o?.message == 'string' ? o.message : null
    f.level = typeof o?.level == 'number' ? o.level : null
    f.reason = typeof o?.reason == 'string' ? o.reason : null

    f.unit = o?.unit ? FeedbackUnitJSONDecoder.parse(o?.unit) : null
    f.equipment = o?.equipment
      ? FeedbackEquipmentJSONDecoder.parse(o?.equipment)
      : null
    f.sensor = o?.sensor ? FeedbackSensorJSONDecoder.parse(o?.sensor) : null
    f.user = o?.user ? FeedbackUserJSONDecoder.parse(o?.user) : null

    try {
      f.state =
        typeof o?.state == 'string' ? FeedbackState.from(o?.state) : null
    } catch (_) {
      f.state = null
    }
    return f
  }
}
