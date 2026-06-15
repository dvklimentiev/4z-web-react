import { wsQuery } from '../../../shared/api/wsClient'

async function getResponseData(type, data) {
  const response = await wsQuery(type, data)

  if (response?.error) {
    throw new Error('Не удалось загрузить данные схем')
  }

  return response?.responseData
}

export async function fetchSchemes(unit = 1) {
  const data = await getResponseData('schemes.find', {
    dateStart: null,
    dateFinish: null,
    unit,
    search: null,
    page: 0,
  })

  return Array.isArray(data) ? data : Object.values(data || {})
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
