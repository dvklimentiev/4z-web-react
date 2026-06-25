import { wsQuery } from '../../../shared/api/wsClient'

async function request(type, data) {
  const response = await wsQuery(type, data)

  if (!response || response.error) {
    throw new Error(response?.error?.message || 'Не удалось выполнить действие')
  }

  return response
}

export async function findAdminEquipment(filter = {}) {
  const response = await wsQuery('equipments.find', {
    id: null,
    dateStart: null,
    dateFinish: null,
    unit: filter.unit ? Number(filter.unit) : null,
    search: filter.search || null,
    models: filter.models && filter.models !== 'all' ? filter.models : null,
    owned: filter.owned ?? null,
    sort: filter.sort || null,
    page: filter.page || 0,
  })

  if (response?.error?.code === 302) {
    return []
  }

  if (!response || response.error) {
    throw new Error(
      response?.error?.message || 'Не удалось загрузить оборудование',
    )
  }

  return Array.isArray(response.responseData) ? response.responseData : []
}

export async function findAdminEquipmentModels() {
  const response = await wsQuery('models.find', null)

  if (response?.error?.code === 302) {
    return []
  }

  if (!response || response.error) {
    throw new Error(response?.error?.message || 'Не удалось загрузить модели')
  }

  return Array.isArray(response.responseData) ? response.responseData : []
}

export async function getAdminEquipment(id) {
  const response = await request('equipments.get', {
    id: Number(id),
  })

  return response.responseData
}

export function checkAdminEquipment(uid) {
  return request('equipments.check', {
    uid,
  })
}

export function createAdminEquipment(data) {
  return request('equipments.create', {
    uid: data.uid,
    unit: data.unit ? Number(data.unit) : null,
    name: '',
    version: '0.0.1',
    model: data.model ? Number(data.model) : null,
    date_made: data.date_made,
    date_distrib: data.date_distrib || null,
    date_activate: null,
    enable: true,
  })
}

export function updateAdminEquipmentOptions(id, options) {
  return request('equipments.update', {
    id: Number(id),
    options,
  })
}

export function blockAdminEquipment(id) {
  return request('equipments.block', {
    id: Number(id),
  })
}

export function unblockAdminEquipment(id) {
  return request('equipments.unblock', {
    id: Number(id),
  })
}

export function removeAdminEquipment(id) {
  return request('equipments.remove', {
    id: Number(id),
  })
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
    throw new Error(response?.error?.message || 'Не удалось загрузить события')
  }

  return Array.isArray(response.responseData)
    ? response.responseData
    : Object.values(response.responseData || {})
}

export async function fetchAdminEquipmentCertificates(uid) {
  const response = await wsQuery('ca.certificate.public', {
    node: uid,
    period: null,
  })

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
  const response = await wsQuery('equipments.permissions.get', {
    id: Number(id),
  })

  if (response?.error?.code === 302) {
    return []
  }

  if (!response || response.error) {
    throw new Error(
      response?.error?.message || 'Не удалось загрузить разрешения',
    )
  }

  if (Array.isArray(response.responseData)) {
    return response.responseData
  }

  return response.responseData ? Object.values(response.responseData) : []
}

export function addAdminEquipmentPermissions(id, users) {
  return request('equipments.permissions.add', {
    id: Number(id),
    users,
  })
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
    throw new Error(response?.error?.message || 'Не удалось убрать разрешение')
  }

  return response
}

export function setAdminEquipmentPaired(id, sensors) {
  return request('equipments.paired.set', {
    equipment: Number(id),
    sensors,
  })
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
    throw new Error(response?.error?.message || 'Не удалось убрать сопряжение')
  }

  return response
}

export async function fetchAdminEquipmentPaired(id) {
  const response = await wsQuery('equipments.paired.get', {
    id: Number(id),
  })

  if (response?.error?.code === 302) {
    return []
  }

  if (!response || response.error) {
    throw new Error(
      response?.error?.message || 'Не удалось загрузить сопряженные датчики',
    )
  }

  if (Array.isArray(response.responseData)) {
    return response.responseData
  }

  return response.responseData ? Object.values(response.responseData) : []
}
