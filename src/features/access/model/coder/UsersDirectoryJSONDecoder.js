export default class UsersDirectoryJSONDecoder {
  static parseList(data) {
    if (!Array.isArray(data)) {
      throw new Error('Сервер вернул некорректный справочник пользователей')
    }

    return data.map((user) => {
      const rawId = user?.uId ?? user?.id
      const id =
        typeof rawId === 'string' && /^\d+$/.test(rawId) ? Number(rawId) : rawId

      if (!Number.isSafeInteger(id) || id <= 0) {
        throw new Error('Сервер вернул некорректный ID пользователя')
      }

      for (const field of ['name', 'email']) {
        if (user[field] != null && typeof user[field] !== 'string') {
          throw new Error('Сервер вернул некорректные данные пользователя')
        }
      }

      return {
        id,
        name: user.name ?? '',
        email: user.email ?? '',
      }
    })
  }
}
