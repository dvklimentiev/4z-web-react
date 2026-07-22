'use strict'

import AJWSQuery from '@/core/networkLayer/wss/AJWSQuery'

function query(connector, type, data) {
  return new Promise((resolve, reject) => {
    connector.query(type, data, (response) => {
      if (response instanceof Error) {
        reject(response)
        return
      }

      if (!response) {
        reject(new Error('Не удалось выполнить запрос'))
        return
      }

      if (response.error) {
        const error = new Error(
          response.error.message || 'Не удалось выполнить запрос',
        )

        error.code = Number(response.error.code)

        reject(error)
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

  async find(filter) {
    console.log('[feedback.find] request', { ...filter })

    try {
      const data = await query(this.connector, 'feedbacks.find', filter)

      console.log('[feedback.find] response', data)

      return data
    } catch (error) {
      console.log('[feedback.find] error', {
        code: error.code,
        message: error.message,
      })

      if (error.code === 302) {
        return []
      }

      throw error
    }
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
