import { wsQuery } from '../../../shared/api/wsClient'

function createPlatformEndpoint() {
  return {
    deviceToken: null,
    endpointArn: null,
    platform: null,
    device: navigator.userAgent,
    version: '4.7.0',
  }
}

export async function loginUser({ login, password }) {
  const authLogin = login.trim()

  const response = await wsQuery('user.signIn', {
    login: authLogin,
    password,
    endpoint: createPlatformEndpoint(),
  })

  console.log('user.signIn response:', response)

  if (!response || response.error) {
    const code = response?.error?.code

    throw new Error(getAuthErrorMessage(code))
  }

  if (!response.responseData) {
    throw new Error('Сервер не вернул данные пользователя')
  }

  return response.responseData
}

function getAuthErrorMessage(code) {
  switch (code) {
    case 203:
      return 'Пользователь уже авторизован'
    case 404:
      return 'Неверный логин или пароль'
    case 413:
      return 'Превышено число попыток'
    case 501:
      return 'Достигнуто максимальное число операторов'
    default:
      return 'Ошибка авторизации'
  }
}
