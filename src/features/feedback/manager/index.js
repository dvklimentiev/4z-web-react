'use strict'
import AJWSQuery from '@/core/networkLayer/wss/AJWSQuery'
import Feedback from '../model/Feedback'
import Feedbacks from '../model/Feedbacks'
import FeedbacksFilter from '../filter'
import FeedbackJSONEncoder from '../coder/FeedbackJSONEncoder'

export default class FeedbacksManager {
  constructor(ajwsx) {
    if (!(ajwsx instanceof AJWSQuery)) throw new Error('Invalid parameter type')
    this.connector = ajwsx
  }
  async find(filter) {
    let bundle = this
    if (!(filter instanceof FeedbacksFilter))
      throw new Error('Illigal atribute type filter. ')
    let rows = await this.connector.query('feedbacks.find', filter)
    return rows.map((o) => Feedbacks.from(o))
  }
  async get(id) {
    let request = {
      id: parseInt(id),
    }
    let row = await this.connector.query('feedbacks.get', request)
    return Feedbacks.from(row)
  }
  async remove(id) {
    let request = {
      id: parseInt(id),
    }
    return await this.connector.query('feedbacks.remove', request)
  }
  async update(o) {
    if (o instanceof Feedback) { 
      throw new Error('Illigal atribute type o. ') 
    }
    let {id, ...attr} = FeedbackJSONEncoder.encode(o)
    return await this.connector.query('feedbacks.update', {id, attr})
  }
  async create(o) {
    let bundle = this
    if (o instanceof Feedback) { 
      throw new Error('Illigal atribute type o. ') 
    }
    let {id, ...attr} = FeedbackJSONEncoder.encode(o)
    return await bundle.connector.query('feedbacks.create', attr)
  }
}
