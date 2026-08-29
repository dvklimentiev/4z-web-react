import { wsQuery } from '../../../shared/api/wsClient'
import {
  cachedApiCall,
  clearCacheNamespace,
} from '../../../shared/lib/apiCache'

const LIST_TTL = 60 * 1000
const DETAIL_TTL = 24 * 60 * 60 * 1000

function createAdminSensorsError(code, message = '') {
  const error = new Error(message)
  error.code = code
  return error
}

function toArray(data) {
  if (Array.isArray(data)) return data
  return data ? Object.values(data) : []
}

async function request(type, data, fallbackCode = 'action') {
  const response = await wsQuery(type, data)

  if (!response || response.error) {
    throw createAdminSensorsError(fallbackCode, response?.error?.message || '')
  }

  return response
}

function getSensorEquipmentId(sensor) {
  return (
    sensor?.owner ??
    sensor?.device ??
    sensor?.equipment ??
    sensor?.equipment_id ??
    sensor?.equipmentId ??
    null
  )
}

export async function findAdminSensors(filter = {}) {
  const requestData = {
    owned: filter.owned ?? null,
    dateStart: filter.dateStart || null,
    dateFinish: filter.dateFinish || null,
    search: filter.search || null,
    sort: filter.sort || null,
    page: filter.page || 0,
  }

  const response = await cachedApiCall(
    'admin.sensors.find',
    requestData,
    () => wsQuery('sensors.find', requestData),
    LIST_TTL,
  )

  if (response?.error?.code === 302) {
    return []
  }

  if (!response || response.error) {
    throw createAdminSensorsError('load', response?.error?.message || '')
  }

  return toArray(response.responseData)
}

export async function getAdminSensor(id) {
  const requestData = {
    id: Number(id),
  }

  const response = await cachedApiCall(
    'admin.sensors.get',
    requestData,
    () => request('sensors.get', requestData, 'detailLoad'),
    DETAIL_TTL,
  )

  return response.responseData
}

export function checkAdminSensor(address) {
  return request(
    'sensors.check',
    {
      address,
    },
    'check',
  )
}

export async function createAdminSensor(data) {
  const response = await request(
    'sensors.create',
    {
      id: data.id ? Number(data.id) : null,
      address: data.address,
      num: data.num ? Number(data.num) : null,
      name: data.name || '',
      firmware: data.firmware || '',
      manufacturer: data.manufacturer || '',
      date_made: data.date_made || null,
      date_distrib: data.date_distrib || null,
    },
    'create',
  )

  clearCacheNamespace('admin.sensors.find')

  return response
}

export async function updateAdminSensorOptions(id, options) {
  const response = await request(
    'sensors.update',
    {
      id: Number(id),
      options: {
        num: options.num ? Number(options.num) : null,
        name: options.name || '',
        manufacturer: options.manufacturer || '',
        firmware: options.firmware || '',
      },
    },
    'save',
  )

  clearCacheNamespace('admin.sensors.find')
  clearCacheNamespace('admin.sensors.get')

  return response
}

export async function removeAdminSensor(id) {
  const response = await request(
    'sensors.remove',
    {
      id: Number(id),
    },
    'remove',
  )

  clearCacheNamespace('admin.sensors.find')
  clearCacheNamespace('admin.sensors.get')
  clearCacheNamespace('admin.sensors.parameters.get')
  clearCacheNamespace('admin.equipments.get')

  return response
}

export async function fetchAdminSensorParameters(id) {
  const requestData = {
    id: Number(id),
  }

  const response = await cachedApiCall(
    'admin.sensors.parameters.get',
    requestData,
    () => wsQuery('sensors.parameters.get', requestData),
    DETAIL_TTL,
  )

  if (response?.error?.code === 302) {
    return []
  }

  if (!response || response.error) {
    throw createAdminSensorsError(
      'parametersLoad',
      response?.error?.message || '',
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
    throw createAdminSensorsError('eventsLoad', response?.error?.message || '')
  }

  return toArray(response.responseData)
}

export async function fetchAdminSensorPairedEquipment(sensor) {
  const equipmentId = getSensorEquipmentId(sensor)

  if (!equipmentId) {
    return []
  }

  const requestData = {
    id: Number(equipmentId),
  }

  const response = await cachedApiCall(
    'admin.equipments.get',
    requestData,
    () => wsQuery('equipments.get', requestData),
    DETAIL_TTL,
  )

  if (response?.error?.code === 302) {
    return []
  }

  if (!response || response.error) {
    throw createAdminSensorsError('pairedLoad', response?.error?.message || '')
  }

  return response.responseData ? [response.responseData] : []
}
