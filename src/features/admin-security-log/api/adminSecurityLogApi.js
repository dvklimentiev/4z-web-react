import { wsQuery } from '../../../shared/api/wsClient'

function createAdminSecurityLogError(code, message = '') {
  const error = new Error(message)
  error.code = code
  return error
}

function toArray(data) {
  if (Array.isArray(data)) return data
  if (data && typeof data === 'object') return Object.values(data)
  return []
}

export async function fetchAdminSecurityLogs(filter = {}) {
  const response = await wsQuery('users.logs', {
    dateStart: filter.dateStart || null,
    dateFinish: filter.dateFinish || null,
    search: filter.search || null,
    type: filter.type && filter.type !== 'all' ? filter.type : null,
    result: filter.result && filter.result !== 'all' ? filter.result : null,
    ip: filter.ip || null,
    userid: filter.userid || null,
    sort: filter.sort || null,
    page: filter.page || 0,
  })

  if (response?.error?.code === 302) {
    return []
  }

  if (!response || response.error) {
    throw createAdminSecurityLogError('load', response?.error?.message || '')
  }

  return toArray(response.responseData)
}
