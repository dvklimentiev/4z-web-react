export function filesRequest(
  connector,
  type,
  data,
  fallbackMessage = 'Не удалось выполнить операцию с файлами',
  timeout = 15000,
) {
  return new Promise((resolve, reject) => {
    connector.queryWithTimeOut(type, data, timeout, (response) => {
      if (response == null) {
        const error = new Error('Превышено время ожидания ответа')
        error.code = 'FILES_REQUEST_TIMEOUT'

        reject(error)
        return
      }

      if (response instanceof Error) {
        reject(response)
        return
      }

      if (response.error) {
        const error = new Error(response.error.message || fallbackMessage)

        error.code = response.error.code ?? 'FILES_REQUEST_FAILED'

        if (response.error.limit != null) {
          error.limit = response.error.limit
        }

        reject(error)
        return
      }

      resolve(response.responseData)
    })
  })
}
