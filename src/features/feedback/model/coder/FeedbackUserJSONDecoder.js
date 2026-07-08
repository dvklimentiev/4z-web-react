'use strict'
import FeedbackUser from '../model/FeedbackUser'

export default class FeedbackUserJSONDecoder {
  static parse(o) {
    let user = new FeedbackUser()
    if (!(o instanceof Object)) throw new Error('Illigal attribute type')
    user.id = typeof o?.id == 'number' ? o.id : null
    user.name = typeof o?.name == 'string' ? o.name : null
    user.email = typeof o?.email == 'string' ? o.email : null
    user.phone = typeof o?.phone == 'string' ? o.phone : null
    user.job = typeof o?.job == 'string' ? o.job : null
    return user
  }
}