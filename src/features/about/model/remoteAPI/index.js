import AJWSQuery from '@/core/networkLayer/wss/AJWSQuery'

function isEmptyResult(error) {
  return Number(error?.code) === 302 || error?.message?.includes('Empty result')
}

function query(connector, type, data, options = {}) {
  const { emptyAsArray = false } = options

  return new Promise((resolve, reject) => {
    connector.query(type, data, (response) => {
      if (emptyAsArray && isEmptyResult(response?.error)) {
        resolve([])
        return
      }

      if (!response || response.error) {
        reject(
          new Error(
            response?.error?.message ||
              'Не удалось получить сведения о лицензиях.',
          ),
        )
        return
      }

      resolve(response.responseData ?? response)
    })
  })
}

export default class AboutRemoteAPI {
  constructor(ajwsx) {
    if (!(ajwsx instanceof AJWSQuery)) {
      throw new Error('Invalid websocket connector.')
    }

    this.connector = ajwsx
  }

  getLicenses(request) {
    return query(this.connector, 'licenses.get.unit', request, {
      emptyAsArray: true,
    })
  }
}
