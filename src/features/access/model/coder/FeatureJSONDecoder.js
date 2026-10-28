export default class FeatureJSONDecoder {
  static parse(data) {
    if (!data || typeof data !== 'object' || Array.isArray(data)) {
      throw new Error('Сервер вернул некорректные данные действия')
    }

    if (!Number.isSafeInteger(data.id) || data.id <= 0) {
      throw new Error('Сервер вернул некорректный идентификатор действия')
    }

    if (typeof data.name !== 'string' || !data.name.trim()) {
      throw new Error('Сервер вернул некорректное имя действия')
    }

    if (data.fullName != null && typeof data.fullName !== 'string') {
      throw new Error('Сервер вернул некорректное название действия')
    }

    if (data.description != null && typeof data.description !== 'string') {
      throw new Error('Сервер вернул некорректное описание действия')
    }

    return {
      id: data.id,
      name: data.name,
      fullName: data.fullName ?? '',
      description: data.description ?? '',
    }
  }

  static parseCreated(data) {
    if (!data || !Number.isSafeInteger(data.insertId) || data.insertId <= 0) {
      throw Object.assign(new Error('Сервер не подтвердил создание действия'), {
        code: 'FEATURE_CREATE_UNCONFIRMED',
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
      throw Object.assign(
        new Error('Сервер не подтвердил изменение действия'),
        {
          code: 'FEATURE_MUTATION_UNCONFIRMED',
        },
      )
    }

    return { affectedRows: data.affectedRows }
  }

  static parseList(data) {
    if (!Array.isArray(data)) {
      throw new Error('Сервер вернул неверный формат списка действий')
    }

    return data.map((item) => FeatureJSONDecoder.parse(item))
  }
}
