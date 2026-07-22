'use strict'

import Feedbacks from '../Feedbacks'
import FeedbacksFilter from '../filter'

function isPlainObject(value) {
  if (!value || typeof value !== 'object') {
    return false
  }

  const prototype = Object.getPrototypeOf(value)

  return prototype === Object.prototype || prototype === null
}

export default class FeedbacksManager {
  constructor(remoteAPI) {
    this.remoteAPI = remoteAPI
  }

  async find(filter) {
    if (!(filter instanceof FeedbacksFilter)) {
      throw new Error('Illegal attribute type filter.')
    }

    const rows = await this.remoteAPI.find(filter)
    const items = Array.isArray(rows) ? rows : Object.values(rows || {})

    return items.map((row) => Feedbacks.from(row))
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

  update(request) {
    if (!isPlainObject(request)) {
      throw new Error('Feedback update request must be a plain object.')
    }

    const { id, attr, options } = request

    if (!Number.isInteger(id)) {
      throw new Error('Feedback id must be an integer.')
    }

    if (!isPlainObject(attr)) {
      throw new Error('Feedback attributes must be a plain object.')
    }

    const data = {
      id,
      attr: { ...attr },
    }

    if (options !== undefined) {
      if (!isPlainObject(options)) {
        throw new Error('Feedback options must be a plain object.')
      }

      data.options = { ...options }
    }

    return this.remoteAPI.update(data)
  }

  async create(data) {
    if (!isPlainObject(data)) {
      throw new Error('Feedback data must be a plain object.')
    }

    if ('id' in data) {
      throw new Error('Feedback id is not allowed when creating.')
    }

    const result = await this.remoteAPI.create({ ...data })

    return result?.insertId ?? result?.id ?? result
  }
}
