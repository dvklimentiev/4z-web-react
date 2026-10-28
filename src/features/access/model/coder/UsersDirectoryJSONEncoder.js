export default class UsersDirectoryJSONEncoder {
  static default(page) {
    if (!Number.isSafeInteger(page) || page < 0) {
      throw new Error('Некорректная страница справочника пользователей')
    }

    return {
      dateStart: null,
      dateFinish: null,
      roles: null,
      unit: null,
      search: null,
      sort: null,
      page,
    }
  }
}
