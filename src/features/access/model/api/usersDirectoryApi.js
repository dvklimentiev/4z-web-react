import AJWSQuery from '@/core/networkLayer/wss/AJWSQuery'
import { accessRequest } from './accessRequest'
import UsersDirectoryJSONEncoder from '../coder/UsersDirectoryJSONEncoder'
import UsersDirectoryJSONDecoder from '../coder/UsersDirectoryJSONDecoder'

export default class UsersDirectoryApi {
  constructor(connector) {
    if (!(connector instanceof AJWSQuery)) {
      throw new Error('Для UsersDirectoryApi требуется экземпляр AJWSQuery')
    }

    this.connector = connector
  }

  async findAll({ signal } = {}) {
    const users = new Map()

    for (let page = 0; ; page += 1) {
      signal?.throwIfAborted()

      let data

      try {
        data = await accessRequest(
          this.connector,
          'users.find',
          UsersDirectoryJSONEncoder.default(page),
          'Не удалось загрузить справочник пользователей',
        )
      } catch (error) {
        signal?.throwIfAborted()

        if (error.code === 302) {
          return [...users.values()]
        }

        throw error
      }

      signal?.throwIfAborted()

      const batch = UsersDirectoryJSONDecoder.parseList(data)

      if (batch.length === 0) {
        return [...users.values()]
      }

      const previousCount = users.size

      for (const user of batch) {
        users.set(user.id, user)
      }

      if (users.size === previousCount) {
        throw new Error('Сервер повторяет страницу справочника пользователей')
      }
    }
  }
}
