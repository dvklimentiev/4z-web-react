export default class UserIdJSONEncoder {
  static default(userId) {
    if (!Number.isSafeInteger(userId) || userId <= 0) {
      throw new Error('Некорректный идентификатор пользователя')
    }

    return { userId }
  }
}
