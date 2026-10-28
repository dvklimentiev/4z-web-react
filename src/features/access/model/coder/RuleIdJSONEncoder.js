export default class RuleIdJSONEncoder {
  static default(id) {
    if (!Number.isSafeInteger(id) || id <= 0) {
      throw new Error('Некорректный идентификатор правила')
    }

    return { id }
  }
}
