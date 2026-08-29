import { wsQuery } from '../../../shared/api/wsClient'
import {
  cachedApiCall,
  clearCacheNamespace,
} from '../../../shared/lib/apiCache'

const LIST_TTL = 60 * 1000
const DETAIL_TTL = 24 * 60 * 60 * 1000

function createAdminEquipmentError(code, message = '') {
  const error = new Error(message)
  error.code = code
  return error
}

async function request(type, data, fallbackCode = 'adminEquipmentAction') {
  const response = await wsQuery(type, data)

  if (!response || response.error) {
    throw createAdminEquipmentError(
      fallbackCode,
      response?.error?.message || '',
    )
  }

  return response
}

export async function findAdminEquipment(filter = {}) {
  const requestData = {
    id: null,
    dateStart: null,
    dateFinish: null,
    unit: filter.unit ? Number(filter.unit) : null,
    search: filter.search || null,
    models: filter.models && filter.models !== 'all' ? filter.models : null,
    owned: filter.owned ?? null,
    sort: filter.sort || null,
    page: filter.page || 0,
  }

  const response = await cachedApiCall(
    'admin.equipments.find',
    requestData,
    () => wsQuery('equipments.find', requestData),
    LIST_TTL,
  )

  if (response?.error?.code === 302) {
    return []
  }

  if (!response || response.error) {
    throw createAdminEquipmentError(
      'adminEquipmentLoad',
      response?.error?.message || '',
    )
  }

  return Array.isArray(response.responseData) ? response.responseData : []
}

export async function findAdminEquipmentModels() {
  const response = await cachedApiCall(
    'admin.models.find',
    null,
    () => wsQuery('models.find', null),
    DETAIL_TTL,
  )

  if (response?.error?.code === 302) {
    return []
  }

  if (!response || response.error) {
    throw createAdminEquipmentError(
      'adminEquipmentModelsLoad',
      response?.error?.message || '',
    )
  }

  return Array.isArray(response.responseData) ? response.responseData : []
}

export async function getAdminEquipment(id) {
  const requestData = {
    id: Number(id),
  }

  const response = await cachedApiCall(
    'admin.equipments.get',
    requestData,
    () => request('equipments.get', requestData, 'adminEquipmentDetailLoad'),
    DETAIL_TTL,
  )

  return response.responseData
}

export function checkAdminEquipment(uid) {
  return request(
    'equipments.check',
    {
      uid,
    },
    'adminEquipmentCheck',
  )
}

export async function createAdminEquipment(data) {
  const response = await request(
    'equipments.create',
    {
      uid: data.uid,
      unit: data.unit ? Number(data.unit) : null,
      name: '',
      version: '0.0.1',
      model: data.model ? Number(data.model) : null,
      date_made: data.date_made,
      date_distrib: data.date_distrib || null,
      date_activate: null,
      enable: true,
    },
    'adminEquipmentCreate',
  )

  clearCacheNamespace('admin.equipments.find')

  return response
}

export async function updateAdminEquipmentOptions(id, options) {
  const response = await request(
    'equipments.update',
    {
      id: Number(id),
      options,
    },
    'adminEquipmentOptionsSave',
  )

  clearCacheNamespace('admin.equipments.find')
  clearCacheNamespace('admin.equipments.get')

  return response
}

export async function blockAdminEquipment(id) {
  const response = await request(
    'equipments.block',
    {
      id: Number(id),
    },
    'adminEquipmentStatusChange',
  )

  clearCacheNamespace('admin.equipments.find')
  clearCacheNamespace('admin.equipments.get')

  return response
}

export async function unblockAdminEquipment(id) {
  const response = await request(
    'equipments.unblock',
    {
      id: Number(id),
    },
    'adminEquipmentStatusChange',
  )

  clearCacheNamespace('admin.equipments.find')
  clearCacheNamespace('admin.equipments.get')

  return response
}

export async function removeAdminEquipment(id) {
  const response = await request(
    'equipments.remove',
    {
      id: Number(id),
    },
    'adminEquipmentRemove',
  )

  clearCacheNamespace('admin.equipments.find')
  clearCacheNamespace('admin.equipments.get')

  return response
}

export async function fetchAdminEquipmentEvents(id, filter = {}) {
  const response = await wsQuery('events.log.find', {
    id: Number(id),
    source_type: 0,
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
    throw createAdminEquipmentError(
      'adminEquipmentEventsLoad',
      response?.error?.message || '',
    )
  }

  return Array.isArray(response.responseData)
    ? response.responseData
    : Object.values(response.responseData || {})
}

export async function fetchAdminEquipmentCertificates(uid) {
  const requestData = {
    node: uid,
    period: null,
  }

  const response = await cachedApiCall(
    'admin.ca.certificate.public',
    requestData,
    () => wsQuery('ca.certificate.public', requestData),
    DETAIL_TTL,
  )

  if (response?.error?.code === 302) {
    return []
  }

  if (response?.error) {
    return []
  }

  if (!response?.responseData) {
    return []
  }

  return Array.isArray(response.responseData)
    ? response.responseData
    : [response.responseData]
}

export async function fetchAdminEquipmentPermissions(id) {
  const requestData = {
    id: Number(id),
  }

  const response = await cachedApiCall(
    'admin.equipments.permissions.get',
    requestData,
    () => wsQuery('equipments.permissions.get', requestData),
    DETAIL_TTL,
  )

  if (response?.error?.code === 302) {
    return []
  }

  if (!response || response.error) {
    throw createAdminEquipmentError(
      'adminEquipmentPermissionsLoad',
      response?.error?.message || '',
    )
  }

  if (Array.isArray(response.responseData)) {
    return response.responseData
  }

  return response.responseData ? Object.values(response.responseData) : []
}

export async function addAdminEquipmentPermissions(id, users) {
  const response = await request(
    'equipments.permissions.add',
    {
      id: Number(id),
      users,
    },
    'adminEquipmentPermissionsAdd',
  )

  clearCacheNamespace('admin.equipments.permissions.get')

  return response
}

export async function removeAdminEquipmentPermission(id, user) {
  const payload = {
    id: Number(id),
    user: Number(user),
  }

  const response = await wsQuery('equipments.permissions.remove', payload)

  const hasRealError =
    response?.error &&
    (response.error.code ||
      response.error.message ||
      Object.keys(response.error).length)

  if (!response || hasRealError) {
    throw createAdminEquipmentError(
      'adminEquipmentPermissionRemove',
      response?.error?.message || '',
    )
  }
  clearCacheNamespace('admin.equipments.permissions.get')
  return response
}

export async function setAdminEquipmentPaired(id, sensors) {
  const response = await request(
    'equipments.paired.set',
    {
      equipment: Number(id),
      sensors,
    },
    'adminEquipmentPairingSave',
  )

  clearCacheNamespace('admin.equipments.paired.get')

  return response
}

export async function removeAdminEquipmentPaired(sensor) {
  const response = await wsQuery('equipments.paired.remove', {
    sensor: Number(sensor),
  })

  const hasRealError =
    response?.error &&
    (response.error.code ||
      response.error.message ||
      Object.keys(response.error).length)

  if (!response || hasRealError) {
    throw createAdminEquipmentError(
      'adminEquipmentPairingRemove',
      response?.error?.message || '',
    )
  }
  clearCacheNamespace('admin.equipments.paired.get')
  return response
}

export async function fetchAdminEquipmentPaired(id) {
  const requestData = {
    id: Number(id),
  }

  const response = await cachedApiCall(
    'admin.equipments.paired.get',
    requestData,
    () => wsQuery('equipments.paired.get', requestData),
    DETAIL_TTL,
  )

  if (response?.error?.code === 302) {
    return []
  }

  if (!response || response.error) {
    throw createAdminEquipmentError(
      'adminEquipmentPairingLoad',
      response?.error?.message || '',
    )
  }

  if (Array.isArray(response.responseData)) {
    return response.responseData
  }

  return response.responseData ? Object.values(response.responseData) : []
}
