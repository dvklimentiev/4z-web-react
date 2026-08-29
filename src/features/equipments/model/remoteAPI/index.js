'use strict'

import AJWSQuery from '@/core/networkLayer/wss/AJWSQuery'

function query(connector, type, data, options = {}) {
  const { emptyAsArray = false } = options

  return new Promise((resolve, reject) => {
    connector.query(type, data, (response) => {
      console.groupCollapsed(`[equipment WS] ${type}`)
      console.log('request:', data)
      console.log('raw response:', response)
      console.log('responseData:', response?.responseData)
      console.log('error:', response?.error)
      console.groupEnd()
      if (response?.error?.code === 302 && emptyAsArray) {
        resolve([])
        return
      }

      if (!response || response.error) {
        reject(new Error(response?.error?.message || ''))
        return
      }

      resolve(response.responseData ?? response)
    })
  })
}

export default class EquipmentsRemoteAPI {
  constructor(ajwsx) {
    if (!(ajwsx instanceof AJWSQuery)) {
      throw new Error('Invalid parameter type')
    }

    this.connector = ajwsx
  }

  tree(request) {
    return query(this.connector, 'equipments.tree.get', request, {
      emptyAsArray: true,
    })
  }

  find(request) {
    return query(this.connector, 'equipments.find', request, {
      emptyAsArray: true,
    })
  }

  getEquipment(id) {
    return query(this.connector, 'equipments.get', {
      id: Number(id),
    })
  }

  getSensor(id) {
    return query(this.connector, 'sensors.get', {
      id: Number(id),
      owned: null,
      dateStart: null,
      dateFinish: null,
      search: null,
      sort: null,
      page: 0,
    })
  }

  getSensorParameters(id) {
    return query(
      this.connector,
      'sensors.parameters.get',
      {
        id: Number(id),
      },
      {
        emptyAsArray: true,
      },
    )
  }

  getEquipmentParameters(id) {
    return query(
      this.connector,
      'equipments.parameters.get',
      {
        id: Number(id),
        dateStart: null,
        dateFinish: null,
        unit: null,
        search: null,
        page: 0,
      },
      {
        emptyAsArray: true,
      },
    )
  }

  getPermissions(request) {
    return query(this.connector, 'equipments.permissions.get', request, {
      emptyAsArray: true,
    })
  }
}
