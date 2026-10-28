export default class FeatureGroupIdJSONEncoder {
  static default(id) {
    if (!Number.isSafeInteger(id) || id <= 0) {
      throw new Error('Некорректный идентификатор группы действий')
    }

    return { id }
  }
}
