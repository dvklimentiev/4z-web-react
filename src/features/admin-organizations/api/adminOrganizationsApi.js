import { wsQuery } from '../../../shared/api/wsClient'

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
  const response = await wsQuery('units.find', {
    dateStart: null,
    dateFinish: null,
    search: filter.search || null,
    sort: filter.sort || null,
    page: filter.page || 0,
  })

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
  const response = await request('units.get', {
    id: Number(id),
  })

  return response.responseData || {}
}

export function updateAdminOrganization(id, attr) {
  return request('units.update', {
    id: Number(id),
    attr,
  })
}
