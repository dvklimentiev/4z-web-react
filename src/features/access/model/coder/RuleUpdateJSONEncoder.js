import RuleIdJSONEncoder from './RuleIdJSONEncoder'

export default class RuleUpdateJSONEncoder {
  static default({ id, level, priority } = {}) {
    RuleIdJSONEncoder.default(id)

    if (level !== 'allow' && level !== 'deny') {
      throw new Error('Некорректный уровень правила')
    }

    if (!Number.isInteger(priority) || priority < 0 || priority > 255) {
      throw new Error('Приоритет должен быть целым числом от 0 до 255')
    }

    return { id, level, priority }
  }
}
