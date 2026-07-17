import { getAuthData } from '../../auth/model/authStorage'
import { wsQuery } from '../../../shared/api/wsClient'
import { cachedApiCall } from '../../../shared/lib/apiCache'

const LIST_TTL = 60 * 1000
const DETAIL_TTL = 24 * 60 * 60 * 1000

function toArray(data) {
  return Array.isArray(data) ? data : Object.values(data || {})
}

function getCurrentUserId() {
  const authData = getAuthData()

  return (
    authData?.user?.uId ?? authData?.user?.id ?? authData?.uId ?? authData?.id
  )
}

function getPermissionUserId(item) {
  return (
    item?.uId ?? item?.user ?? item?.user_id ?? item?.userid ?? item?.userId
  )
}

async function fetchEquipmentPermissions(id) {
  const request = {
    id: Number(id),
  }

  const response = await cachedApiCall(
    'equipments.permissions.get',
    request,
    () => wsQuery('equipments.permissions.get', request),
    DETAIL_TTL,
  )

  if (response?.error?.code === 302) {
    return []
  }

  if (response?.error) {
    return []
  }

  return toArray(response.responseData)
}

async function hasCurrentUserAccess(equipmentId, currentUserId) {
  if (!currentUserId) {
    return false
  }

  const permissions = await fetchEquipmentPermissions(equipmentId)

  return permissions.some(
    (permission) =>
      String(getPermissionUserId(permission)) === String(currentUserId),
  )
}

async function filterAccessibleEquipments(items) {
  const currentUserId = getCurrentUserId()

  if (!currentUserId) {
    return []
  }

  const checkedItems = await Promise.all(
    items.map(async (item) => ({
      item,
      hasAccess: await hasCurrentUserAccess(item.id, currentUserId),
    })),
  )

  return checkedItems
    .filter((entry) => entry.hasAccess)
    .map((entry) => entry.item)
}

async function fetchAccessibleEquipmentIds(unit) {
  const request = {
    id: null,
    dateStart: null,
    dateFinish: null,
    unit,
    owned: null,
    search: null,
    page: 0,
  }

  const response = await cachedApiCall(
    'equipments.find',
    request,
    () => wsQuery('equipments.find', request),
    LIST_TTL,
  )

  if (response?.error?.code === 302) {
    return new Set()
  }

  if (response?.error) {
    return new Set()
  }

  const accessibleItems = await filterAccessibleEquipments(
    toArray(response.responseData),
  )

  return new Set(accessibleItems.map((item) => String(item.id)))
}

function filterEquipmentTree(items, accessibleEquipmentIds) {
  const itemById = new Map(items.map((item) => [String(item.id), item]))
  const visibleIds = new Set()

  items.forEach((item) => {
    const id = String(item.id)

    if (!accessibleEquipmentIds.has(id)) {
      return
    }

    visibleIds.add(id)

    let parent = item.parent

    while (parent != null) {
      const parentId = String(parent)

      visibleIds.add(parentId)
      parent = itemById.get(parentId)?.parent
    }
  })

  let changed = true

  while (changed) {
    changed = false

    items.forEach((item) => {
      const id = String(item.id)
      const parentId = String(item.parent)

      if (
        !visibleIds.has(id) &&
        item.parent != null &&
        visibleIds.has(parentId)
      ) {
        visibleIds.add(id)
        changed = true
      }
    })
  }

  return items.filter((item) => visibleIds.has(String(item.id)))
}

export async function fetchEquipmentTree(unit = 1) {
  const request = {
    id: null,
    dateStart: null,
    dateFinish: null,
    unit,
    search: null,
    page: 0,
  }

  const [response, accessibleEquipmentIds] = await Promise.all([
    cachedApiCall(
      'equipments.tree.get',
      request,
      () => wsQuery('equipments.tree.get', request),
      LIST_TTL,
    ),
    fetchAccessibleEquipmentIds(unit),
  ])

  console.log('equipments.tree.get raw response:', response)
  console.log('accessibleEquipmentIds:', accessibleEquipmentIds)

  if (response?.error) {
    throw new Error('Не удалось загрузить оборудование')
  }

  const data = Array.isArray(response?.responseData)
    ? response.responseData
    : []

  console.log('equipment tree response:', response)
  console.log('equipment tree data:', data)
  console.log(
    'equipment tree filtered:',
    filterEquipmentTree(data, accessibleEquipmentIds),
  )
  return filteredData
  // return filterEquipmentTree(data, accessibleEquipmentIds)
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
  const request = { id: equipmentId }

  return cachedApiCall(
    'equipments.get',
    request,
    () => getResponseData('equipments.get', request),
    DETAIL_TTL,
  )
}

export function fetchSensor(id) {
  const sensorId = Number(String(id).split('.').at(-1))
  const request = {
    id: sensorId,
    owned: null,
    dateStart: null,
    dateFinish: null,
    search: null,
    sort: null,
    page: 0,
  }

  return cachedApiCall(
    'sensors.get',
    request,
    () => getResponseData('sensors.get', request),
    DETAIL_TTL,
  )
}

export async function fetchSensorParameters(id) {
  const sensorId = Number(String(id).split('.').at(-1))
  const request = {
    id: sensorId,
    owned: null,
    dateStart: null,
    dateFinish: null,
    search: null,
    sort: null,
    page: 0,
  }

  const data = await cachedApiCall(
    'sensors.parameters.get',
    request,
    () => getResponseData('sensors.parameters.get', request),
    DETAIL_TTL,
  )

  return toArray(data)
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

  return toArray(data)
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

export async function fetchEquipments(unit) {
  const request = {
    id: null,
    dateStart: null,
    dateFinish: null,
    unit,
    owned: null,
    search: null,
    page: 0,
  }

  const response = await cachedApiCall(
    'equipments.find',
    request,
    () => wsQuery('equipments.find', request),
    LIST_TTL,
  )

  if (!unit) {
    throw new Error('Не указан объект для загрузки оборудования')
  }

  if (response?.error?.code === 302) {
    return []
  }

  if (response?.error) {
    throw new Error('Не удалось загрузить оборудование')
  }

  return toArray(response.responseData)
}

export function fetchEquipmentParameters(id) {
  const equipmentId = Number(String(id).split('.')[0])
  const request = {
    id: equipmentId,
    dateStart: null,
    dateFinish: null,
    unit: null,
    search: null,
    page: 0,
  }

  return cachedApiCall(
    'equipments.parameters.get',
    request,
    () => getResponseData('equipments.parameters.get', request),
    DETAIL_TTL,
  )
}
