export default class RulesFilterJSONEncoder {
  static default({
    featureId = null,
    roleId = null,
    userId = null,
    level = null,
    page = 0,
  } = {}) {
    for (const [name, value] of Object.entries({
      featureId,
      roleId,
      userId,
    })) {
      if (value !== null && (!Number.isSafeInteger(value) || value <= 0)) {
        throw new Error(`Некорректный идентификатор фильтра: ${name}`)
      }
    }

    if (level !== null && level !== 'allow' && level !== 'deny') {
      throw new Error('Некорректный уровень правила')
    }

    if (!Number.isSafeInteger(page) || page < 0) {
      throw new Error('Некорректный номер страницы')
    }

    return { featureId, roleId, userId, level, page }
  }
}
