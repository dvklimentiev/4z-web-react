import AJWSQuery from '@/core/networkLayer/wss/AJWSQuery'

function query(connector, type, data, options = {}) {
  const { emptyAsArray = false } = options

  return new Promise((resolve, reject) => {
    connector.query(type, data, (response) => {
      if (response instanceof Error) {
        reject(response)
        return
      }

      const errorCode = Number(response?.error?.code)

      if (errorCode === 302 && emptyAsArray) {
        resolve([])
        return
      }

      if (!response) {
        reject(new Error(''))
        return
      }

      if (response.error) {
        const error = new Error(response.error.message || '')

        error.code = Number.isFinite(errorCode)
          ? errorCode
          : response.error.code

        reject(error)
        return
      }

      const hasResponseData = Object.prototype.hasOwnProperty.call(
        response,
        'responseData',
      )

      resolve(hasResponseData ? response.responseData : response)
    })
  })
}

export default class MalfunctionTypesRemoteAPI {
  constructor(ajwsx) {
    if (!(ajwsx instanceof AJWSQuery)) {
      throw new Error('Invalid parameter type')
    }

    this.connector = ajwsx
  }

  find(filter) {
    return query(this.connector, 'catalog.malfunction.find', filter, {
      emptyAsArray: true,
    })
  }

  get(request) {
    return query(this.connector, 'catalog.malfunction.get', request)
  }

  create(data) {
    return query(this.connector, 'catalog.malfunction.create', data)
  }

  update(request) {
    return query(this.connector, 'catalog.malfunction.update', request)
  }

  remove(request) {
    return query(this.connector, 'catalog.malfunction.remove', request)
  }
}
