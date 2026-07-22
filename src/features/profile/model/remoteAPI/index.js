import AJWSQuery from '@/core/networkLayer/wss/AJWSQuery'

function query(connector, type, data) {
  return new Promise((resolve, reject) => {
    connector.query(type, data, (response) => {
      if (!response || response.error) {
        reject(
          new Error(
            response?.error?.message || 'Не удалось выполнить запрос профиля',
          ),
        )

        return
      }

      resolve(response.responseData ?? response)
    })
  })
}

export default class ProfileRemoteAPI {
  constructor(connector) {
    if (!(connector instanceof AJWSQuery)) {
      throw new Error('Invalid profile websocket connector.')
    }

    this.connector = connector
  }

  updateUser(id, attr) {
    return query(this.connector, 'users.update', {
      id,
      attr,
    })
  }

  changePassword(id, password) {
    return query(this.connector, 'users.update', {
      id,
      attr: {
        password,
      },
    })
  }

  getCompany(id) {
    return query(this.connector, 'units.get', {
      id,
    })
  }

  updateCompany(id, attr) {
    return query(this.connector, 'units.update', {
      id,
      attr,
    })
  }
}
