import AJWSQuery from '@/core/networkLayer/wss/AJWSQuery'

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
            response?.error?.message ||
              'Не удалось выполнить запрос аналитики.',
          ),
        )
        return
      }

      resolve(response.responseData ?? response)
    })
  })
}

export default class ArchiveRemoteAPI {
  constructor(connector) {
    if (!(connector instanceof AJWSQuery)) {
      throw new Error('Invalid websocket connector.')
    }

    this.connector = connector
  }

  find(request) {
    return query(this.connector, 'datasets.find', request, {
      emptyAsArray: true,
    })
  }

  get(id) {
    return query(this.connector, 'datasets.get', {
      id: Number(id),
    })
  }

  getValues(request) {
    return query(this.connector, 'ledger.values.cross.avg', request, {
      emptyAsArray: true,
    })
  }

  create(attr) {
    return query(this.connector, 'datasets.create', {
      attr,
    })
  }

  update(id, attr) {
    return query(this.connector, 'datasets.update', {
      id: Number(id),
      attr,
    })
  }

  remove(id) {
    return query(this.connector, 'datasets.remove', {
      id: Number(id),
    })
  }
}
