'use strict'

import Feedback from '../data/Feedback'
import Feedbacks from '../Feedbacks'
import FeedbacksFilter from '../filter'
import FeedbackJSONEncoder from '../coder/FeedbackJSONEncoder'

export default class FeedbacksManager {
  constructor(remoteAPI) {
    this.remoteAPI = remoteAPI
  }

  async find(filter) {
    if (!(filter instanceof FeedbacksFilter)) {
      throw new Error('Illegal attribute type filter.')
    }

    const rows = await this.remoteAPI.find(filter)

    return Array.isArray(rows) ? rows.map((o) => Feedbacks.from(o)) : []
  }

  async get(id) {
    const row = await this.remoteAPI.get({
      id: parseInt(id),
    })

    return Feedbacks.from(row)
  }

  remove(id) {
    return this.remoteAPI.remove({
      id: parseInt(id),
    })
  }

  update(feedback) {
    if (!(feedback instanceof Feedback)) {
      throw new Error('Illegal attribute type feedback.')
    }

    const { id, ...attr } = FeedbackJSONEncoder.default(feedback)

    return this.remoteAPI.update({ id, attr })
  }

  create(feedback) {
    if (!(feedback instanceof Feedback)) {
      throw new Error('Illegal attribute type feedback.')
    }

    const { id, ...attr } = FeedbackJSONEncoder.default(feedback)

    return this.remoteAPI.create(attr)
  }
}
