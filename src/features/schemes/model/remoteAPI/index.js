import AJWSQuery from '@/core/networkLayer/wss/AJWSQuery'
import { subscribeWsEvent } from '../../../../shared/api/wsClient'

function query(connector, type, data, options = {}) {
  const { emptyAsArray = false } = options

  return new Promise((resolve, reject) => {
    connector.query(type, data, (response) => {
      if (response?.error?.code === 302 && emptyAsArray) {
        resolve([])
        return
      }

      if (!response || response.error) {
        reject(
          new Error(
            response?.error?.message || 'Не удалось выполнить запрос схем',
          ),
        )
        return
      }

      resolve(response.responseData ?? response)
    })
  })
}

export default class SchemesRemoteAPI {
  constructor(ajwsx) {
    if (!(ajwsx instanceof AJWSQuery)) {
      throw new Error('Invalid websocket connector.')
    }

    this.connector = ajwsx
  }

  find(request) {
    return query(this.connector, 'schemes.find', request, {
      emptyAsArray: true,
    })
  }

  get(id) {
    return query(this.connector, 'schemes.get', {
      id: Number(id),
    })
  }

  create(attr) {
    return query(this.connector, 'schemes.create', {
      attr,
    })
  }

  update(id, attr) {
    return query(this.connector, 'schemes.update', {
      id: Number(id),
      attr,
    })
  }

  remove(id) {
    return query(this.connector, 'schemes.remove', {
      id: Number(id),
    })
  }

  getCurrentValues(ids) {
    return query(
      this.connector,
      'ledger.current.get',
      {
        unit: null,
        dateStart: null,
        dateFinish: null,
        ids,
        page: 0,
      },
      {
        emptyAsArray: true,
      },
    )
  }

  subscribeCurrentValues(listener) {
    if (typeof listener !== 'function') {
      throw new Error('Current values listener must be a function.')
    }

    return subscribeWsEvent('node.onEvent', listener)
  }

  sendCommand({ parameterId, value }) {
    return query(this.connector, 'user.event.send', {
      sensorid: 1,
      parameterid: parameterId,
      value,
      timeout: 1,
    })
  }
}
