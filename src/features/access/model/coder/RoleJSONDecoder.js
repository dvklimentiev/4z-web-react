export default class RoleJSONDecoder {
  static parse(data) {
    if (!data || typeof data !== 'object' || Array.isArray(data)) {
      throw new Error('Сервер вернул некорректные данные роли')
    }

    if (!Number.isSafeInteger(data.id) || data.id <= 0) {
      throw new Error('Сервер вернул некорректный идентификатор роли')
    }

    if (
      data.unit !== null &&
      (!Number.isSafeInteger(data.unit) || data.unit <= 0)
    ) {
      throw new Error('Сервер вернул некорректную организацию роли')
    }

    if (typeof data.name !== 'string') {
      throw new Error('Сервер вернул некорректное название роли')
    }

    if (data.description != null && typeof data.description !== 'string') {
      throw new Error('Сервер вернул некорректное описание роли')
    }

    return {
      id: data.id,
      unit: data.unit,
      name: data.name,
      description: data.description ?? '',
    }
  }

  static parseCreated(data) {
    if (!data || !Number.isSafeInteger(data.insertId) || data.insertId <= 0) {
      throw Object.assign(new Error('Сервер не подтвердил создание роли'), {
        code: 'ROLE_CREATE_UNCONFIRMED',
      })
    }

    return { insertId: data.insertId }
  }

  static parseMutation(data) {
    if (
      !data ||
      !Number.isSafeInteger(data.affectedRows) ||
      data.affectedRows < 0
    ) {
      throw Object.assign(new Error('Сервер не подтвердил изменение роли'), {
        code: 'ROLE_MUTATION_UNCONFIRMED',
      })
    }

    return { affectedRows: data.affectedRows }
  }

  static parseList(data) {
    if (!Array.isArray(data)) {
      throw new Error('Сервер вернул неверный формат списка ролей')
    }

    return data.map((item) => RoleJSONDecoder.parse(item))
  }
}
