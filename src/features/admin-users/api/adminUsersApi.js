import { wsQuery } from '../../../shared/api/wsClient'
import {
  cachedApiCall,
  clearCacheNamespace,
} from '../../../shared/lib/apiCache'

const LIST_TTL = 60 * 1000

async function request(type, data) {
  const response = await wsQuery(type, data)

  if (!response || response.error) {
    throw new Error(response?.error?.message || 'Не удалось выполнить действие')
  }

  return response
}

export async function updateAdminUser(userId, attr) {
  const response = await request('users.update', {
    id: Number(userId),
    attr,
  })

  clearCacheNamespace('admin.users.find')

  return response
}

export async function changeAdminUserPassword(userId, password) {
  const response = await request('users.update', {
    id: Number(userId),
    attr: {
      password,
    },
  })

  clearCacheNamespace('admin.users.find')

  return response
}

export async function findAdminUsers(filter = {}) {
  const request = {
    dateStart: null,
    dateFinish: null,
    roles: null,
    unit: filter.unit ? Number(filter.unit) : null,
    search: filter.search || null,
    sort: filter.sort || null,
    page: filter.page || 0,
  }

  const response = await cachedApiCall(
    'admin.users.find',
    request,
    () => wsQuery('users.find', request),
    LIST_TTL,
  )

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

export async function createAdminUser(data) {
  const response = await request('users.create', {
    unit: data.unit ? Number(data.unit) : null,
    name: data.name,
    email: data.email,
    passwd: data.password,
    phone: data.phone,
    roles: data.admin ? 'admin' : 'customer',
  })

  clearCacheNamespace('admin.users.find')

  return response
}

export async function blockAdminUser(userId) {
  const response = await request('users.block', {
    id: Number(userId),
  })

  clearCacheNamespace('admin.users.find')

  return response
}

export async function unblockAdminUser(userId) {
  const response = await request('users.unblock', {
    id: Number(userId),
  })

  clearCacheNamespace('admin.users.find')

  return response
}
