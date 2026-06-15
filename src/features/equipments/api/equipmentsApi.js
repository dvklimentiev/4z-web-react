import { wsQuery } from '../../../shared/api/wsClient'

export async function fetchEquipmentTree(unit = 1) {
  const response = await wsQuery('equipments.tree.get', {
    id: null,
    dateStart: null,
    dateFinish: null,
    unit,
    search: null,
    page: 0,
  })

  if (response?.error) {
    throw new Error('Не удалось загрузить оборудование')
  }

  return Array.isArray(response?.responseData) ? response.responseData : []
}

async function getResponseData(type, data) {
  const response = await wsQuery(type, data)

  if (response?.error || !response?.responseData) {
    throw new Error('Не удалось загрузить данные')
  }

  return response.responseData
}

export function fetchEquipment(id) {
  const equipmentId = Number(String(id).split('.')[0])

  return getResponseData('equipments.get', { id: equipmentId })
}

export function fetchSensor(id) {
  const sensorId = Number(String(id).split('.').at(-1))

  return getResponseData('sensors.get', {
    id: sensorId,
    owned: null,
    dateStart: null,
    dateFinish: null,
    search: null,
    sort: null,
    page: 0,
  })
}

export async function fetchSensorParameters(id) {
  const sensorId = Number(String(id).split('.').at(-1))

  const data = await getResponseData('sensors.parameters.get', {
    id: sensorId,
    owned: null,
    dateStart: null,
    dateFinish: null,
    search: null,
    sort: null,
    page: 0,
  })

  return Array.isArray(data) ? data : Object.values(data)
}

export async function fetchEvents(id, entityType, filter = {}) {
  const data = await getResponseData('events.log.find', {
    id: Number(id),
    source_type: entityType === 'equipment' ? 0 : null,
    type: filter.type && filter.type !== 'all' ? filter.type : null,
    level: filter.level && filter.level !== 'all' ? filter.level : null,
    dateStart: filter.dateStart || null,
    dateFinish: filter.dateFinish || null,
    qos: 0,
    page: 0,
  })

  return Array.isArray(data) ? data : Object.values(data || {})
}

export async function fetchEquipmentCertificates(uid) {
  if (!uid) {
    return []
  }

  const response = await wsQuery('ca.certificate.public', {
    node: uid,
    period: null,
  })

  if (
    response?.error?.code === 302 ||
    response?.error?.message?.includes('Empty result') ||
    response?.error?.message?.includes(
      'No valid Public Key Certificate records for this node',
    )
  ) {
    return []
  }

  if (response?.error) {
    throw new Error(
      response.error.message || 'Не удалось загрузить сертификаты',
    )
  }

  const data = response?.responseData

  if (!data) {
    return []
  }

  return Array.isArray(data) ? data : [data]
}

export async function fetchEquipments(unit = 1) {
  const data = await getResponseData('equipments.find', {
    id: null,
    dateStart: null,
    dateFinish: null,
    unit,
    search: null,
    page: 0,
  })

  return Array.isArray(data) ? data : Object.values(data || {})
}

export function fetchEquipmentParameters(id) {
  const equipmentId = Number(String(id).split('.')[0])

  return getResponseData('equipments.parameters.get', {
    id: equipmentId,
    dateStart: null,
    dateFinish: null,
    unit: null,
    search: null,
    page: 0,
  })
}
