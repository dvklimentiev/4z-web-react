import { wsQuery } from '../../../shared/api/wsClient'
import {
  cachedApiCall,
  clearCacheNamespace,
} from '../../../shared/lib/apiCache'

const LIST_TTL = 60 * 1000
const DETAIL_TTL = 24 * 60 * 60 * 1000
const REPORT_TTL = 5 * 60 * 1000

async function getResponseData(type, data) {
  const response = await wsQuery(type, data)

  if (response?.error) {
    throw new Error('Не удалось загрузить данные аналитики')
  }

  return response?.responseData
}

export async function fetchDatasets(unit = 1) {
  const request = {
    id: null,
    dateStart: null,
    dateFinish: null,
    unit,
    search: null,
    page: 0,
  }

  const data = await cachedApiCall(
    'datasets.find',
    request,
    () => getResponseData('datasets.find', request),
    LIST_TTL,
  )

  return Array.isArray(data) ? data : Object.values(data || {})
}

export function fetchDataset(id) {
  const request = {
    id: Number(id),
  }

  return cachedApiCall(
    'datasets.get',
    request,
    () => getResponseData('datasets.get', request),
    DETAIL_TTL,
  )
}

export async function fetchDatasetValues(proxy) {
  const request = {
    ids: proxy.ids || [],
    values: proxy.values || null,
    names: proxy.names || [],
    level: proxy.level ?? 1,
    aggregate: proxy.aggregate || 'AVG',
    frequency: proxy.frequency ?? 0.5,
    dateStart: proxy.dateStart || null,
    dateFinish: proxy.dateFinish || null,
    sort: proxy.sort || null,
    page: proxy.page ?? 0,
    offset: proxy.offset ?? 100,
    where: proxy.where || null,
  }

  const data = await cachedApiCall(
    'ledger.values.cross.avg',
    request,
    () => getResponseData('ledger.values.cross.avg', request),
    REPORT_TTL,
  )

  const rows = Array.isArray(data) ? data : Object.values(data || {})

  return rows.reverse()
}

export async function updateDatasetProxy(id, proxy) {
  const result = await getResponseData('datasets.update', {
    id: Number(id),
    attr: {
      proxy: JSON.stringify(proxy),
    },
  })

  clearCacheNamespace('datasets.find')
  clearCacheNamespace('datasets.get')
  clearCacheNamespace('ledger.values.cross.avg')

  return result
}

export async function createDataset(attr) {
  const result = await getResponseData('datasets.create', {
    attr,
  })

  clearCacheNamespace('datasets.find')

  return result
}

export async function updateDatasetProfile(id, profile) {
  const result = await getResponseData('datasets.update', {
    id: Number(id),
    attr: {
      name: profile.name.trim(),
      description: profile.description.trim(),
    },
  })

  clearCacheNamespace('datasets.find')
  clearCacheNamespace('datasets.get')

  return result
}

export async function removeDataset(id) {
  const result = await getResponseData('datasets.remove', {
    id: Number(id),
  })

  clearCacheNamespace('datasets.find')
  clearCacheNamespace('datasets.get')
  clearCacheNamespace('ledger.values.cross.avg')

  return result
}
