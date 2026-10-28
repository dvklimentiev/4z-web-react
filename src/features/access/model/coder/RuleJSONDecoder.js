export default class RuleJSONDecoder {
  static parse(data) {
    if (!data || typeof data !== 'object' || Array.isArray(data)) {
      throw new Error('Сервер вернул некорректные данные правила')
    }

    for (const name of ['id', 'unit']) {
      if (!Number.isSafeInteger(data[name]) || data[name] <= 0) {
        throw new Error(`Некорректное поле правила: ${name}`)
      }
    }

    for (const name of ['feature', 'featureGroup', 'role', 'user']) {
      const value = data[name]

      if (value !== null && (!Number.isSafeInteger(value) || value <= 0)) {
        throw new Error(`Некорректная ссылка в правиле: ${name}`)
      }
    }

    if ((data.feature !== null) === (data.featureGroup !== null)) {
      throw new Error(
        'Правило должно ссылаться на действие или группу действий',
      )
    }

    if ((data.role !== null) === (data.user !== null)) {
      throw new Error('Правило должно ссылаться на роль или пользователя')
    }

    if (data.level !== 'allow' && data.level !== 'deny') {
      throw new Error('Сервер вернул некорректный уровень правила')
    }

    if (!Number.isFinite(data.priority)) {
      throw new Error('Сервер вернул некорректный приоритет правила')
    }

    return {
      id: data.id,
      feature: data.feature,
      featureGroup: data.featureGroup,
      role: data.role,
      user: data.user,
      unit: data.unit,
      level: data.level,
      priority: data.priority,
    }
  }

  static parseCreated(data) {
    if (!data || !Number.isSafeInteger(data.insertId) || data.insertId <= 0) {
      throw Object.assign(new Error('Сервер не подтвердил создание правила'), {
        code: 'RULE_CREATE_UNCONFIRMED',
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
        new Error('Сервер не подтвердил результат операции'),
        {
          code: 'RULE_MUTATION_UNCONFIRMED',
        },
      )
    }

    return { affectedRows: data.affectedRows }
  }

  static parseList(data) {
    if (!Array.isArray(data)) {
      throw new Error('Сервер вернул неверный формат списка правил')
    }

    return data.map((item) => RuleJSONDecoder.parse(item))
  }
}
