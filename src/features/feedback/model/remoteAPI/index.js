'use strict'

import AJWSQuery from '@/core/networkLayer/wss/AJWSQuery'

function query(connector, type, data) {
  return new Promise((resolve, reject) => {
    connector.query(type, data, (response) => {
      if (!response || response.error) {
        reject(
          new Error(response?.error?.message || 'Не удалось выполнить запрос'),
        )
        return
      }

      resolve(response.responseData ?? response)
    })
  })
}

export default class FeedbackRemoteAPI {
  constructor(ajwsx) {
    if (!(ajwsx instanceof AJWSQuery)) {
      throw new Error('Invalid parameter type')
    }

    this.connector = ajwsx
  }

  find(filter) {
    return query(this.connector, 'feedbacks.find', filter)
  }

  get(request) {
    return query(this.connector, 'feedbacks.get', request)
  }

  remove(request) {
    return query(this.connector, 'feedbacks.remove', request)
  }

  update(request) {
    return query(this.connector, 'feedbacks.update', request)
  }

  create(data) {
    return query(this.connector, 'feedbacks.create', data)
  }
}
