import { wsQuery } from '../../../shared/api/wsClient'

function toArray(data) {
  if (Array.isArray(data)) return data
  return data ? Object.values(data) : []
}

async function request(type, data) {
  const response = await wsQuery(type, data)

  if (!response || response.error) {
    throw new Error(response?.error?.message || 'Не удалось выполнить действие')
  }

  return response
}

export async function findAdminSensors(filter = {}) {
  const response = await wsQuery('sensors.find', {
    owned: filter.owned ?? null,
    dateStart: filter.dateStart || null,
    dateFinish: filter.dateFinish || null,
    search: filter.search || null,
    sort: filter.sort || null,
    page: filter.page || 0,
  })

  if (response?.error?.code === 302) {
    return []
  }

  if (!response || response.error) {
    throw new Error(response?.error?.message || 'Не удалось загрузить датчики')
  }

  return toArray(response.responseData)
}

export async function getAdminSensor(id) {
  const response = await request('sensors.get', {
    id: Number(id),
  })

  return response.responseData
}

export function checkAdminSensor(address) {
  return request('sensors.check', {
    address,
  })
}

export function createAdminSensor(data) {
  return request('sensors.create', {
    id: data.id ? Number(data.id) : null,
    address: data.address,
    num: data.num ? Number(data.num) : null,
    name: data.name || '',
    firmware: data.firmware || '',
    manufacturer: data.manufacturer || '',
    date_made: data.date_made || null,
    date_distrib: data.date_distrib || null,
  })
}

export function updateAdminSensorOptions(id, options) {
  return request('sensors.update', {
    id: Number(id),
    options: {
      num: options.num ? Number(options.num) : null,
      name: options.name || '',
      manufacturer: options.manufacturer || '',
      firmware: options.firmware || '',
    },
  })
}

export function removeAdminSensor(id) {
  return request('sensors.remove', {
    id: Number(id),
  })
}

export async function fetchAdminSensorParameters(id) {
  const response = await wsQuery('sensors.parameters.get', {
    id: Number(id),
  })

  if (response?.error?.code === 302) {
    return []
  }

  if (!response || response.error) {
    throw new Error(
      response?.error?.message || 'Не удалось загрузить параметры',
    )
  }

  return toArray(response.responseData)
}

export async function fetchAdminSensorEvents(id, filter = {}) {
  const response = await wsQuery('events.log.find', {
    id: Number(id),
    source_type: 2,
    type: filter.type && filter.type !== 'all' ? filter.type : null,
    level: filter.level && filter.level !== 'all' ? filter.level : null,
    dateStart: filter.dateStart || null,
    dateFinish: filter.dateFinish || null,
    qos: 0,
    page: filter.page || 0,
  })

  if (response?.error?.code === 302) {
    return []
  }

  if (!response || response.error) {
    throw new Error(response?.error?.message || 'Не удалось загрузить события')
  }

  return toArray(response.responseData)
}

export async function fetchAdminSensorPairedEquipment(id) {
  const response = await wsQuery('peers.get', {
    id: Number(id),
  })

  if (response?.error?.code === 302) {
    return []
  }

  if (!response || response.error) {
    throw new Error(
      response?.error?.message || 'Не удалось загрузить сопряжение',
    )
  }

  return toArray(response.responseData)
}
