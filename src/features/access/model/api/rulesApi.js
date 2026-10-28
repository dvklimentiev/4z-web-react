import AJWSQuery from '@/core/networkLayer/wss/AJWSQuery'
import { accessRequest } from './accessRequest'
import RulesFilterJSONEncoder from '../coder/RulesFilterJSONEncoder'
import RuleJSONDecoder from '../coder/RuleJSONDecoder'
import RuleJSONEncoder from '../coder/RuleJSONEncoder'
import RuleIdJSONEncoder from '../coder/RuleIdJSONEncoder'
import RuleUpdateJSONEncoder from '../coder/RuleUpdateJSONEncoder'

export default class RulesApi {
  constructor(connector) {
    if (!(connector instanceof AJWSQuery)) {
      throw new Error('Для RulesApi требуется экземпляр AJWSQuery')
    }

    this.connector = connector
  }

  async get(id) {
    const request = RuleIdJSONEncoder.default(id)

    const data = await accessRequest(
      this.connector,
      'access.rules.get',
      request,
      'Не удалось загрузить правило доступа',
    )

    return RuleJSONDecoder.parse(data)
  }

  async create(rule) {
    const request = RuleJSONEncoder.default(rule)

    const data = await accessRequest(
      this.connector,
      'access.rules.create',
      request,
      'Не удалось создать правило доступа',
    )

    return RuleJSONDecoder.parseCreated(data)
  }

  async update(rule) {
    const request = RuleUpdateJSONEncoder.default(rule)

    const data = await accessRequest(
      this.connector,
      'access.rules.update',
      request,
      'Не удалось изменить правило доступа',
    )

    return RuleJSONDecoder.parseMutation(data)
  }

  async remove(id) {
    const request = RuleIdJSONEncoder.default(id)

    const data = await accessRequest(
      this.connector,
      'access.rules.remove',
      request,
      'Не удалось удалить правило доступа',
    )

    return RuleJSONDecoder.parseMutation(data)
  }

  async find(filter = {}) {
    const request = RulesFilterJSONEncoder.default(filter)

    const data = await accessRequest(
      this.connector,
      'access.rules.find',
      request,
      'Не удалось загрузить правила доступа',
    )

    return RuleJSONDecoder.parseList(data)
  }

  async findAll(filter = {}, { signal } = {}) {
    const rules = []
    const seenIds = new Set()

    for (let page = 0; ; page += 1) {
      signal?.throwIfAborted()

      const batch = await this.find({ ...filter, page })

      signal?.throwIfAborted()

      if (batch.length === 0) {
        return rules
      }

      const previousCount = rules.length

      for (const rule of batch) {
        if (seenIds.has(rule.id)) continue

        seenIds.add(rule.id)
        rules.push(rule)
      }

      if (rules.length === previousCount) {
        throw new Error(
          'Сервер повторяет страницу правил. Проверьте обработку параметра page',
        )
      }
    }
  }
}
