import { wsQuery } from '../../../shared/api/wsClient'

export async function loginAdmin({ login, password }) {
  const authLogin = login.trim()

  const response = await wsQuery('user.signIn', {
    login: authLogin,
    password,
  })

  if (!response || response.error) {
    throw new Error(getAuthErrorMessage(response?.error?.code))
  }

  const authData = response.responseData

  if (!authData || authData.code !== 200 || !authData.user) {
    throw new Error('Неверный логин или пароль')
  }

  const roles = Array.isArray(authData.user.roles)
    ? authData.user.roles
    : String(authData.user.roles || '')
        .split(',')
        .map((role) => role.trim())
        .filter(Boolean)

  const canEnterAdmin = roles.includes('admin') || roles.includes('super')

  if (!canEnterAdmin) {
    throw new Error('У пользователя нет прав администратора')
  }

  return authData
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
