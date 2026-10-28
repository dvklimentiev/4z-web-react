export default class RoleGroupJSONDecoder {
  static parse(data) {
    if (!data || typeof data !== 'object' || Array.isArray(data)) {
      throw new Error('Сервер вернул некорректные данные группы ролей')
    }

    if (!Number.isSafeInteger(data.id) || data.id <= 0) {
      throw new Error('Сервер вернул некорректный ID группы ролей')
    }

    if (typeof data.name !== 'string' || !data.name.trim()) {
      throw new Error('Сервер вернул некорректное имя группы ролей')
    }

    if (data.description != null && typeof data.description !== 'string') {
      throw new Error('Сервер вернул некорректное описание группы ролей')
    }

    return {
      id: data.id,
      name: data.name,
      description: data.description ?? '',
    }
  }

  static parseList(data) {
    if (!Array.isArray(data)) {
      throw new Error('Сервер вернул некорректный список групп ролей')
    }

    return data.map((item) => RoleGroupJSONDecoder.parse(item))
  }
}
