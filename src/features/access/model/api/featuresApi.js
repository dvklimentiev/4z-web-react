import AJWSQuery from '@/core/networkLayer/wss/AJWSQuery'
import { accessRequest } from './accessRequest'
import FeaturesFilterJSONEncoder from '../coder/FeaturesFilterJSONEncoder'
import FeatureJSONDecoder from '../coder/FeatureJSONDecoder'
import FeatureIdJSONEncoder from '../coder/FeatureIdJSONEncoder'
import FeatureJSONEncoder from '../coder/FeatureJSONEncoder'
import FeatureUpdateJSONEncoder from '../coder/FeatureUpdateJSONEncoder'

export default class FeaturesApi {
  constructor(connector) {
    if (!(connector instanceof AJWSQuery)) {
      throw new Error('Для FeaturesApi требуется экземпляр AJWSQuery')
    }

    this.connector = connector
  }

  async get(id) {
    const request = FeatureIdJSONEncoder.default(id)

    const data = await accessRequest(
      this.connector,
      'access.features.get',
      request,
      'Не удалось загрузить действие',
    )

    return FeatureJSONDecoder.parse(data)
  }

  async create(feature) {
    const request = FeatureJSONEncoder.default(feature)

    const data = await accessRequest(
      this.connector,
      'access.features.create',
      request,
      'Не удалось создать действие',
    )

    return FeatureJSONDecoder.parseCreated(data)
  }

  async update(feature) {
    const request = FeatureUpdateJSONEncoder.default(feature)

    const data = await accessRequest(
      this.connector,
      'access.features.update',
      request,
      'Не удалось изменить действие',
    )

    return FeatureJSONDecoder.parseMutation(data)
  }

  async find(filter = {}) {
    const request = FeaturesFilterJSONEncoder.default(filter)

    const data = await accessRequest(
      this.connector,
      'access.features.find',
      request,
      'Не удалось загрузить действия системы',
    )

    return FeatureJSONDecoder.parseList(data)
  }

  async findAll(filter = {}, { signal } = {}) {
    const features = []
    const seenIds = new Set()

    for (let page = 0; ; page += 1) {
      signal?.throwIfAborted()

      const batch = await this.find({
        ...filter,
        page,
      })

      signal?.throwIfAborted()

      if (batch.length === 0) {
        return features
      }

      const previousCount = features.length

      for (const feature of batch) {
        if (seenIds.has(feature.id)) continue

        seenIds.add(feature.id)
        features.push(feature)
      }

      if (features.length === previousCount) {
        throw new Error(
          'Сервер повторяет страницу действий. Проверьте обработку параметра page',
        )
      }
    }
  }
}
