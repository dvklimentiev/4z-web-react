export function accessRequest(
  connector,
  type,
  data,
  fallbackMessage = 'Не удалось выполнить запрос',
) {
  return new Promise((resolve, reject) => {
    connector.query(type, data, (response) => {
      if (type === 'access.roles.find' || type === 'access.check') {
        console.log('[access]', {
          type,
          request: data,
          response,
        })
      }

      if (response == null) {
        const error = new Error('Превышено время ожидания ответа')
        error.code = 'ACCESS_REQUEST_TIMEOUT'

        reject(error)
        return
      }

      if (response instanceof Error) {
        reject(response)
        return
      }

      if (response.error) {
        const error = new Error(response.error.message || fallbackMessage)

        error.code = response.error.code ?? 'ACCESS_REQUEST_FAILED'

        reject(error)
        return
      }

      resolve(response.responseData)
    })
  })
}
