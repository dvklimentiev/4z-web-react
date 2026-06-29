import { wsQuery } from '../../../shared/api/wsClient'
import {
  cachedApiCall,
  clearCacheNamespace,
} from '../../../shared/lib/apiCache'

const LIST_TTL = 60 * 1000
const DETAIL_TTL = 24 * 60 * 60 * 1000

function toArray(data) {
  if (Array.isArray(data)) return data
  if (data && typeof data === 'object') return Object.values(data)
  return []
}

async function request(type, data) {
  const response = await wsQuery(type, data)

  if (!response || response.error) {
    throw new Error(response?.error?.message || 'Не удалось выполнить действие')
  }

  return response
}

export async function findAdminOrganizations(filter = {}) {
  const requestData = {
    dateStart: null,
    dateFinish: null,
    search: filter.search || null,
    sort: filter.sort || null,
    page: filter.page || 0,
  }

  const response = await cachedApiCall(
    'admin.organizations.find',
    requestData,
    () => wsQuery('units.find', requestData),
    LIST_TTL,
  )

  if (response?.error?.code === 302) {
    return []
  }

  if (!response || response.error) {
    throw new Error(
      response?.error?.message || 'Не удалось загрузить организации',
    )
  }

  return toArray(response.responseData)
}

export async function getAdminOrganization(id) {
  const requestData = {
    id: Number(id),
  }

  const response = await cachedApiCall(
    'admin.organizations.get',
    requestData,
    () => request('units.get', requestData),
    DETAIL_TTL,
  )

  return response.responseData || {}
}

export async function updateAdminOrganization(id, attr) {
  const response = await request('units.update', {
    id: Number(id),
    attr,
  })

  clearCacheNamespace('admin.organizations.find')
  clearCacheNamespace('admin.organizations.get')

  return response
}
