import { wsQuery } from '../../../shared/api/wsClient'

async function request(type, data) {
  const response = await wsQuery(type, data)

  if (!response || response.error) {
    throw new Error(response?.error?.message || 'Не удалось выполнить действие')
  }

  return response
}

export function updateAdminUser(userId, attr) {
  return request('users.update', {
    id: Number(userId),
    attr,
  })
}

export function changeAdminUserPassword(userId, password) {
  return request('users.update', {
    id: Number(userId),
    attr: {
      password,
    },
  })
}

export async function findAdminUsers(filter = {}) {
  const response = await wsQuery('users.find', {
    dateStart: null,
    dateFinish: null,
    roles: null,
    unit: filter.unit ? Number(filter.unit) : null,
    search: filter.search || null,
    sort: filter.sort || null,
    page: filter.page || 0,
  })

  if (response?.error?.code === 302) {
    return []
  }

  if (!response || response.error) {
    throw new Error(
      response?.error?.message || 'Не удалось загрузить пользователей',
    )
  }

  return Array.isArray(response.responseData) ? response.responseData : []
}

export function createAdminUser(data) {
  return request('users.create', {
    unit: data.unit ? Number(data.unit) : null,
    name: data.name,
    email: data.email,
    passwd: data.password,
    phone: data.phone,
    roles: data.admin ? 'admin' : 'customer',
  })
}
