import { wsQuery } from '../../../shared/api/wsClient'
import { wssConnection } from '../../../legacy/core/networkLayer/wss/index.js'
import {
  clearConnectionAuthentication,
  markConnectionAuthenticated,
} from '../model/authConnection'

function createAuthError(code) {
  const error = new Error()
  error.code = code
  return error
}

export async function loginAdmin({ login, password }) {
  const authLogin = login.trim()
  clearConnectionAuthentication()

  const response = await wsQuery('user.signIn', {
    login: authLogin,
    password,
  })

  if (!response || response.error) {
    throw createAuthError(getAuthErrorCode(response?.error?.code))
  }

  const authData = response.responseData

  if (!authData || authData.code !== 200 || !authData.user) {
    throw createAuthError('invalidCredentials')
  }

  const roles = Array.isArray(authData.user.roles)
    ? authData.user.roles
    : String(authData.user.roles || '')
        .split(',')
        .map((role) => role.trim())
        .filter(Boolean)

  const canEnterAdmin = roles.includes('admin') || roles.includes('super')

  if (!canEnterAdmin) {
    throw createAuthError('adminAccessDenied')
  }

  markConnectionAuthenticated(wssConnection.socket, 'admin', authLogin)
  return authData
}

function getAuthErrorCode(code) {
  switch (code) {
    case 203:
      return 'alreadyAuthorized'
    case 404:
      return 'invalidCredentials'
    case 413:
      return 'tooManyAttempts'
    case 501:
      return 'operatorLimitReached'
    default:
      return 'authorization'
  }
}
