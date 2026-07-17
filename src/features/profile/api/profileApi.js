import { wsQuery } from '../../../shared/api/wsClient'

async function request(type, data) {
  const response = await wsQuery(type, data)

  if (!response || response.error) {
    throw new Error(
      response?.error?.message || 'Не удалось сохранить изменения',
    )
  }

  return response
}

export function updateUserProfile(userId, attr) {
  return request('users.update', {
    id: Number(userId),
    attr,
  })
}

export function changeUserPassword(userId, password) {
  return request('users.update', {
    id: Number(userId),
    attr: {
      password,
    },
  })
}

export async function fetchCompanyProfile(unitId) {
  const response = await request('units.get', {
    id: Number(unitId),
  })

  return response.responseData || {}
}

export async function updateCompanyProfile(unitId, profile) {
  const response = await request('units.update', {
    id: Number(unitId),
    attr: profile,
  })

  const result = response.responseData ?? response

  if (result?.state === false) {
    throw new Error(
      result?.message || 'Сервер не сохранил изменения организации',
    )
  }

  return result
}
