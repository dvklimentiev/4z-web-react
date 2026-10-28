export default class FeatureGroupJSONDecoder {
  static parse(data) {
    if (!data || typeof data !== 'object' || Array.isArray(data)) {
      throw new Error('Сервер вернул некорректные данные группы действий')
    }

    if (!Number.isSafeInteger(data.id) || data.id <= 0) {
      throw new Error('Сервер вернул некорректный ID группы действий')
    }

    if (typeof data.name !== 'string' || !data.name.trim()) {
      throw new Error('Сервер вернул некорректное имя группы действий')
    }

    if (data.fullName != null && typeof data.fullName !== 'string') {
      throw new Error('Сервер вернул некорректное название группы действий')
    }

    return {
      id: data.id,
      name: data.name,
      fullName: data.fullName ?? '',
    }
  }

  static parseCreated(data) {
    if (!data || !Number.isSafeInteger(data.insertId) || data.insertId <= 0) {
      throw Object.assign(new Error('Сервер не подтвердил создание группы'), {
        code: 'FEATURE_GROUP_CREATE_UNCONFIRMED',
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
        new Error('Сервер не подтвердил изменение группы действий'),
        { code: 'FEATURE_GROUP_MUTATION_UNCONFIRMED' },
      )
    }

    return { affectedRows: data.affectedRows }
  }

  static parseList(data) {
    if (!Array.isArray(data)) {
      throw new Error('Сервер вернул некорректный список групп действий')
    }

    return data.map((item) => FeatureGroupJSONDecoder.parse(item))
  }
}
