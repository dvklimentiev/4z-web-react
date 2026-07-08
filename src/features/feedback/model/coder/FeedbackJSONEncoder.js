'use strict'

import Feedback from '../model/Feedback'

export default class FeedbackJSONEncoder {
  static default(o) {
    if (!(o instanceof Feedback)) throw new Error('Illegal argument type')
    return {
      id: o.id,
      unit: o.unit?.id ?? null,
      user: o.user?.id ?? null,
      date: o.date,
      level: o.level,
      equipment: o.equipment?.id ?? null,
      sensor: o.sensor?.id ?? null,
      reason: o.reason,
      subject: o.subject,
      message: o.message,
      state: o.state,
    }
  }
  static stringify(o) {
    return JSON.stringify(this.default(o))
  }
}
