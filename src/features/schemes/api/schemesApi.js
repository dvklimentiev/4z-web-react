import { wsQuery } from '../../../shared/api/wsClient'

import {
  fetchEquipmentParameters,
  fetchEquipments,
} from '../../equipments/api/equipmentsApi'

async function getResponseData(type, data) {
  const response = await wsQuery(type, data)

  if (response?.error) {
    throw new Error('Не удалось загрузить данные схем')
  }

  return response?.responseData
}

function toArray(data) {
  return Array.isArray(data) ? data : Object.values(data || {})
}

function parseJsonValue(value, fallback) {
  if (value && typeof value === 'object') {
    return value
  }

  try {
    return JSON.parse(value || fallback)
  } catch {
    return JSON.parse(fallback)
  }
}

function getSchemeParameterIds(scheme) {
  const proxy = parseJsonValue(scheme.proxy, '{}')
  const ids = new Set()

  Object.values(proxy).forEach((nodeProxy) => {
    ;[...(nodeProxy?.incoming || []), ...(nodeProxy?.outgoing || [])].forEach(
      (item) => {
        if (item.parameterId !== null && item.parameterId !== undefined) {
          ids.add(String(item.parameterId))
        }
      },
    )
  })

  return ids
}

function filterSchemeTreeByIds(schemes, allowedIds) {
  const schemeById = new Map(
    schemes.map((scheme) => [String(scheme.id), scheme]),
  )
  const visibleIds = new Set()

  schemes.forEach((scheme) => {
    const id = String(scheme.id)

    if (!allowedIds.has(id)) {
      return
    }

    visibleIds.add(id)

    let parent = scheme.parent

    while (parent != null) {
      const parentId = String(parent)

      visibleIds.add(parentId)
      parent = schemeById.get(parentId)?.parent
    }
  })

  return schemes.filter((scheme) => visibleIds.has(String(scheme.id)))
}

async function fetchAccessibleParameterIds(unit) {
  const equipments = await fetchEquipments(unit)
  const results = await Promise.allSettled(
    equipments.map((equipment) => fetchEquipmentParameters(equipment.id)),
  )

  const ids = new Set()

  results.forEach((result) => {
    if (result.status !== 'fulfilled') {
      return
    }

    toArray(result.value).forEach((parameter) => {
      const id = parameter.parameterId ?? parameter.id

      if (id !== null && id !== undefined) {
        ids.add(String(id))
      }
    })
  })

  console.log('accessible parameter ids:', [...ids])

  return ids
}

export async function fetchSchemes(unit = 1) {
  const data = await getResponseData('schemes.find', {
    dateStart: null,
    dateFinish: null,
    unit,
    search: null,
    page: 0,
  })

  return toArray(data)
}

export function fetchScheme(id) {
  return getResponseData('schemes.get', {
    id: Number(id),
  })
}

export function updateSchemeProfile(id, profile) {
  return getResponseData('schemes.update', {
    id: Number(id),
    attr: {
      name: profile.name.trim(),
      description: profile.description.trim(),
    },
  })
}

export function createScheme(attr) {
  return getResponseData('schemes.create', {
    attr: {
      ...attr,
      data: JSON.stringify({ nodes: [] }),
      proxy: JSON.stringify({}),
    },
  })
}

export function removeScheme(id) {
  return getResponseData('schemes.remove', {
    id: Number(id),
  })
}

export function updateSchemeModel(id, model, proxy) {
  return getResponseData('schemes.update', {
    id: Number(id),
    attr: {
      data: JSON.stringify(model),
      proxy: JSON.stringify(proxy || {}),
    },
  })
}

export async function fetchCurrentSchemeValues(ids) {
  const data = await getResponseData('ledger.current.get', {
    unit: null,
    dateStart: null,
    dateFinish: null,
    ids,
    page: 0,
  })

  return Array.isArray(data) ? data : Object.values(data || {})
}

export function sendSchemeCommand(command) {
  return getResponseData('user.event.send', {
    sensorid: 1,
    parameterid: command.parameterId,
    value: command.value,
    timeout: 1,
  })
}
