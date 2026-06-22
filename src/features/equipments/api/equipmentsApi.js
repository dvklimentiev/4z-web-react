import { getAuthData } from '../../auth/model/authStorage'
import { wsQuery } from '../../../shared/api/wsClient'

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
  const response = await wsQuery('equipments.permissions.get', {
    id: Number(id),
  })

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
  const response = await wsQuery('equipments.find', {
    id: null,
    dateStart: null,
    dateFinish: null,
    unit,
    owned: null,
    search: null,
    page: 0,
  })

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
  const [response, accessibleEquipmentIds] = await Promise.all([
    wsQuery('equipments.tree.get', {
      id: null,
      dateStart: null,
      dateFinish: null,
      unit,
      search: null,
      page: 0,
    }),
    fetchAccessibleEquipmentIds(unit),
  ])

  if (response?.error) {
    throw new Error('Не удалось загрузить оборудование')
  }

  const data = Array.isArray(response?.responseData)
    ? response.responseData
    : []

  return filterEquipmentTree(data, accessibleEquipmentIds)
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

export async function fetchEquipments(unit = 1) {
  const data = await getResponseData('equipments.find', {
    id: null,
    dateStart: null,
    dateFinish: null,
    unit,
    owned: null,
    search: null,
    page: 0,
  })

  return filterAccessibleEquipments(toArray(data))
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
