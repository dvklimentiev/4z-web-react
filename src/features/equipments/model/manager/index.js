'use strict'

import EquipmentTreeItemJSONDecoder from '../coder/EquipmentTreeItemJSONDecoder'
import EquipmentsFilterJSONEncoder from '../coder/EquipmentsFilterJSONEncoder'
import EquipmentJSONDecoder from '../coder/EquipmentJSONDecoder'
import SensorJSONDecoder from '../coder/SensorJSONDecoder'
import EquipmentsFilter from '../filter/EquipmentsFilter'
import EquipmentPermissionJSONDecoder from '../coder/EquipmentPermissionJSONDecoder'
import EquipmentAccessPolicy from '../policy/EquipmentAccessPolicy'

function toArray(data) {
  return Array.isArray(data) ? data : Object.values(data || {})
}

function defineItemTypes(items) {
  const parentIds = new Set(
    items
      .filter((item) => item.parent != null)
      .map((item) => String(item.parent)),
  )

  items.forEach((item) => {
    if (item.type) {
      return
    }

    item.type =
      item.parent == null || parentIds.has(String(item.id))
        ? 'equipment'
        : 'sensor'
  })

  return items
}

function filterTreeByAccess(items, accessibleEquipmentIds) {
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

export default class EquipmentsManager {
  constructor(remoteAPI) {
    if (!remoteAPI || typeof remoteAPI.tree !== 'function') {
      throw new Error('Invalid remote API')
    }

    this.remoteAPI = remoteAPI
  }

  async tree(filter) {
    if (!(filter instanceof EquipmentsFilter)) {
      throw new Error('Illegal attribute type filter.')
    }

    const request = EquipmentsFilterJSONEncoder.default(filter)
    const data = await this.remoteAPI.tree(request)

    const items = toArray(data).map((row) =>
      EquipmentTreeItemJSONDecoder.parse(row),
    )

    return defineItemTypes(items)
  }

  async find(filter) {
    if (!(filter instanceof EquipmentsFilter)) {
      throw new Error('Illegal attribute type filter.')
    }

    const request = EquipmentsFilterJSONEncoder.default(filter)

    const data = await this.remoteAPI.find(request)

    return toArray(data).map((row) => EquipmentJSONDecoder.parse(row))
  }

  async getPermissions(equipmentId) {
    const id = Number(equipmentId)

    if (!Number.isFinite(id) || id <= 0) {
      throw new Error('Invalid equipment id.')
    }

    const data = await this.remoteAPI.getPermissions({
      id,
    })

    return toArray(data).map((row) => EquipmentPermissionJSONDecoder.parse(row))
  }

  async accessibleTree(filter, currentUserId) {
    const policy = new EquipmentAccessPolicy(currentUserId)

    const [treeItems, equipments] = await Promise.all([
      this.tree(filter),
      this.find(filter),
    ])

    const accessChecks = await Promise.all(
      equipments.map(async (equipment) => {
        try {
          const permissions = await this.getPermissions(equipment.id)

          return policy.canView(permissions) ? String(equipment.id) : null
        } catch {
          return null
        }
      }),
    )

    const accessibleEquipmentIds = new Set(accessChecks.filter(Boolean))

    return filterTreeByAccess(treeItems, accessibleEquipmentIds)
  }

  async getEquipment(id) {
    const equipmentId = Number(String(id).split('.')[0])

    if (!Number.isFinite(equipmentId) || equipmentId <= 0) {
      throw new Error('Invalid equipment id.')
    }

    const data = await this.remoteAPI.getEquipment(equipmentId)

    return EquipmentJSONDecoder.parse(data)
  }

  async getSensor(id) {
    const sensorId = Number(String(id).split('.').at(-1))

    if (!Number.isFinite(sensorId) || sensorId <= 0) {
      throw new Error('Invalid sensor id.')
    }

    const data = await this.remoteAPI.getSensor(sensorId)

    return SensorJSONDecoder.parse(data)
  }

  async getSensorParameters(id) {
    const sensorId = Number(String(id).split('.').at(-1))

    if (!Number.isFinite(sensorId) || sensorId <= 0) {
      throw new Error('Invalid sensor id.')
    }

    const data = await this.remoteAPI.getSensorParameters(sensorId)

    return toArray(data)
  }

  async getEquipmentParameters(id) {
    const equipmentId = Number(String(id).split('.')[0])

    if (!Number.isFinite(equipmentId) || equipmentId <= 0) {
      throw new Error('Invalid equipment id.')
    }

    const data = await this.remoteAPI.getEquipmentParameters(equipmentId)

    return toArray(data)
  }
}
