import { wsQuery } from '../../../shared/api/wsClient'

function createAuthError(code) {
  const error = new Error()
  error.code = code
  return error
}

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
    throw createAuthError(getAuthErrorCode(response?.error?.code))
  }

  if (!response.responseData) {
    throw createAuthError('userDataMissing')
  }

  return response.responseData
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
