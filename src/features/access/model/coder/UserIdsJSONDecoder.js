export default class UserIdsJSONDecoder {
  static parseList(data) {
    if (
      !Array.isArray(data) ||
      data.some((id) => !Number.isSafeInteger(id) || id <= 0)
    ) {
      throw new Error('Сервер вернул некорректный список пользователей роли')
    }

    return [...new Set(data)]
  }
}
