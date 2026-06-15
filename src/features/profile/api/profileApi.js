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
  return request('user.changePassword', {
    id: Number(userId),
    password,
  })
}

export async function fetchCompanyProfile(unitId) {
  const response = await request('units.get', {
    id: Number(unitId),
  })

  return response.responseData || {}
}

export function updateCompanyProfile(unitId, profile) {
  return request('units.update', {
    id: Number(unitId),
    attr: profile,
  })
}
