import { wsQuery } from '../../../shared/api/wsClient'

async function getResponseData(type, data) {
  const response = await wsQuery(type, data)

  if (response?.error) {
    throw new Error('Не удалось загрузить данные аналитики')
  }

  return response?.responseData
}

export async function fetchDatasets(unit = 1) {
  const data = await getResponseData('datasets.find', {
    id: null,
    dateStart: null,
    dateFinish: null,
    unit,
    search: null,
    page: 0,
  })

  return Array.isArray(data) ? data : Object.values(data || {})
}

export function fetchDataset(id) {
  return getResponseData('datasets.get', {
    id: Number(id),
  })
}

export async function fetchDatasetValues(proxy) {
  const data = await getResponseData('ledger.values.cross.avg', {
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
  })

  const rows = Array.isArray(data) ? data : Object.values(data || {})

  return rows.reverse()
}

export function updateDatasetProxy(id, proxy) {
  return getResponseData('datasets.update', {
    id: Number(id),
    attr: {
      proxy: JSON.stringify(proxy),
    },
  })
}

export function createDataset(attr) {
  return getResponseData('datasets.create', {
    attr,
  })
}

export function updateDatasetProfile(id, profile) {
  return getResponseData('datasets.update', {
    id: Number(id),
    attr: {
      name: profile.name.trim(),
      description: profile.description.trim(),
    },
  })
}

export function removeDataset(id) {
  return getResponseData('datasets.remove', {
    id: Number(id),
  })
}
