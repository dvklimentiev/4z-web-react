import AJWSQuery from '@/core/networkLayer/wss/AJWSQuery'
import { accessRequest } from './accessRequest'
import RoleGroupsFilterJSONEncoder from '../coder/RoleGroupsFilterJSONEncoder'
import RoleGroupJSONDecoder from '../coder/RoleGroupJSONDecoder'

export default class RoleGroupsApi {
  constructor(connector) {
    if (!(connector instanceof AJWSQuery)) {
      throw new Error('Для RoleGroupsApi требуется экземпляр AJWSQuery')
    }

    this.connector = connector
  }

  async find(filter = {}) {
    const request = RoleGroupsFilterJSONEncoder.default(filter)

    const data = await accessRequest(
      this.connector,
      'access.role-groups.find',
      request,
      'Не удалось загрузить группы ролей',
    )

    return RoleGroupJSONDecoder.parseList(data)
  }

  async findAll(filter = {}, { signal } = {}) {
    const groups = []
    const seenIds = new Set()

    for (let page = 0; ; page += 1) {
      signal?.throwIfAborted()

      const batch = await this.find({ ...filter, page })

      signal?.throwIfAborted()

      if (batch.length === 0) return groups

      const previousCount = groups.length

      for (const group of batch) {
        if (seenIds.has(group.id)) continue

        seenIds.add(group.id)
        groups.push(group)
      }

      if (groups.length === previousCount) {
        throw new Error(
          'Сервер повторяет страницу групп ролей. Проверьте обработку page',
        )
      }
    }
  }
}
