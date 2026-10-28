import AJWSQuery from '@/core/networkLayer/wss/AJWSQuery'
import { accessRequest } from './accessRequest'
import FeatureGroupsFilterJSONEncoder from '../coder/FeatureGroupsFilterJSONEncoder'
import FeatureGroupJSONDecoder from '../coder/FeatureGroupJSONDecoder'
import FeatureGroupMembershipJSONEncoder from '../coder/FeatureGroupMembershipJSONEncoder'
import FeatureGroupIdJSONEncoder from '../coder/FeatureGroupIdJSONEncoder'
import FeatureGroupJSONEncoder from '../coder/FeatureGroupJSONEncoder'
import FeatureJSONDecoder from '../coder/FeatureJSONDecoder'

export default class FeatureGroupsApi {
  constructor(connector) {
    if (!(connector instanceof AJWSQuery)) {
      throw new Error('Для FeatureGroupsApi требуется экземпляр AJWSQuery')
    }

    this.connector = connector
  }

  async get(id) {
    const request = FeatureGroupIdJSONEncoder.default(id)

    const data = await accessRequest(
      this.connector,
      'access.feature-groups.get',
      request,
      'Не удалось загрузить группу действий',
    )

    return FeatureGroupJSONDecoder.parse(data)
  }

  async create(group) {
    const request = FeatureGroupJSONEncoder.default(group)

    const data = await accessRequest(
      this.connector,
      'access.feature-groups.create',
      request,
      'Не удалось создать группу действий',
    )

    return FeatureGroupJSONDecoder.parseCreated(data)
  }

  async add(membership) {
    const request = FeatureGroupMembershipJSONEncoder.default(membership)

    const data = await accessRequest(
      this.connector,
      'access.feature-groups.add',
      request,
      'Не удалось добавить действие в группу',
    )

    return FeatureGroupJSONDecoder.parseMutation(data)
  }

  async features(id) {
    const request = FeatureGroupIdJSONEncoder.default(id)

    const data = await accessRequest(
      this.connector,
      'access.feature-groups.features',
      request,
      'Не удалось загрузить действия группы',
    )

    return FeatureJSONDecoder.parseList(data)
  }

  async removeFrom(membership) {
    const request = FeatureGroupMembershipJSONEncoder.default(membership)

    const data = await accessRequest(
      this.connector,
      'access.feature-groups.removeFrom',
      request,
      'Не удалось убрать действие из группы',
    )

    return FeatureGroupJSONDecoder.parseMutation(data)
  }

  async find(filter = {}) {
    const request = FeatureGroupsFilterJSONEncoder.default(filter)

    const data = await accessRequest(
      this.connector,
      'access.feature-groups.find',
      request,
      'Не удалось загрузить группы действий',
    )

    return FeatureGroupJSONDecoder.parseList(data)
  }

  async findAll(filter = {}, { signal } = {}) {
    const groups = []
    const seenIds = new Set()

    for (let page = 0; ; page += 1) {
      signal?.throwIfAborted()

      const batch = await this.find({ ...filter, page })

      signal?.throwIfAborted()

      if (batch.length === 0) {
        return groups
      }

      const previousCount = groups.length

      for (const group of batch) {
        if (seenIds.has(group.id)) continue

        seenIds.add(group.id)
        groups.push(group)
      }

      if (groups.length === previousCount) {
        throw new Error(
          'Сервер повторяет страницу групп действий. Проверьте обработку page',
        )
      }
    }
  }
}
