import AJWSQuery from '@/core/networkLayer/wss/AJWSQuery'
import { accessRequest } from './accessRequest'
import RoleJSONEncoder from '../coder/RoleJSONEncoder'
import RoleJSONDecoder from '../coder/RoleJSONDecoder'
import RolesFilterJSONEncoder from '../coder/RolesFilterJSONEncoder'
import RoleIdJSONEncoder from '../coder/RoleIdJSONEncoder'
import UserIdJSONEncoder from '../coder/UserIdJSONEncoder'
import RoleAssignmentJSONEncoder from '../coder/RoleAssignmentJSONEncoder'
import RoleUpdateJSONEncoder from '../coder/RoleUpdateJSONEncoder'
import UserIdsJSONDecoder from '../coder/UserIdsJSONDecoder'

export default class RolesApi {
  constructor(connector) {
    if (!(connector instanceof AJWSQuery)) {
      throw new Error('Для RolesApi требуется экземпляр AJWSQuery')
    }

    this.connector = connector
  }

  async get(id) {
    const request = RoleIdJSONEncoder.default(id)

    const data = await accessRequest(
      this.connector,
      'access.roles.get',
      request,
      'Не удалось загрузить роль',
    )

    return RoleJSONDecoder.parse(data)
  }

  async update(role) {
    const request = RoleUpdateJSONEncoder.default(role)

    const data = await accessRequest(
      this.connector,
      'access.roles.update',
      request,
      'Не удалось изменить роль',
    )

    return RoleJSONDecoder.parseMutation(data)
  }

  async remove(id) {
    const request = RoleIdJSONEncoder.default(id)

    const data = await accessRequest(
      this.connector,
      'access.roles.remove',
      request,
      'Не удалось удалить роль',
    )

    return RoleJSONDecoder.parseMutation(data)
  }

  async find(filter = {}) {
    const request = RolesFilterJSONEncoder.default(filter)

    const data = await accessRequest(
      this.connector,
      'access.roles.find',
      request,
      'Не удалось загрузить роли',
    )

    return RoleJSONDecoder.parseList(data)
  }

  async findAll(filter = {}, { signal } = {}) {
    const roles = []
    const seenIds = new Set()

    for (let page = 0; ; page += 1) {
      signal?.throwIfAborted()

      const batch = await this.find({
        ...filter,
        page,
      })

      signal?.throwIfAborted()

      if (batch.length === 0) {
        return roles
      }

      const previousCount = roles.length

      for (const role of batch) {
        if (seenIds.has(role.id)) continue

        seenIds.add(role.id)
        roles.push(role)
      }

      if (roles.length === previousCount) {
        throw new Error(
          'Сервер повторяет страницу ролей. Проверьте обработку параметра page',
        )
      }
    }
  }

  async users(roleId) {
    const request = RoleIdJSONEncoder.default(roleId)

    const data = await accessRequest(
      this.connector,
      'access.roles.users',
      request,
      'Не удалось загрузить пользователей роли',
    )

    return UserIdsJSONDecoder.parseList(data)
  }

  async forUser(userId) {
    const request = UserIdJSONEncoder.default(userId)

    const data = await accessRequest(
      this.connector,
      'access.users.roles',
      request,
      'Не удалось загрузить роли пользователя',
    )

    return RoleJSONDecoder.parseList(data)
  }

  assign(assignment) {
    const request = RoleAssignmentJSONEncoder.default(assignment)

    return accessRequest(
      this.connector,
      'access.roles.assign',
      request,
      'Не удалось назначить роль',
    )
  }

  unassign(assignment) {
    const request = RoleAssignmentJSONEncoder.default(assignment)

    return accessRequest(
      this.connector,
      'access.roles.unassign',
      request,
      'Не удалось снять роль',
    )
  }

  async create(role) {
    const request = RoleJSONEncoder.default(role)

    const data = await accessRequest(
      this.connector,
      'access.roles.create',
      request,
      'Не удалось создать роль',
    )

    return RoleJSONDecoder.parseCreated(data)
  }
}
