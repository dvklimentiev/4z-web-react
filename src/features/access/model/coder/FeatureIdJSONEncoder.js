export default class FeatureIdJSONEncoder {
  static default(id) {
    if (!Number.isSafeInteger(id) || id <= 0) {
      throw new Error('Некорректный идентификатор действия')
    }

    return { id }
  }
}
