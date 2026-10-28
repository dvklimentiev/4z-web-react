export default class RuleJSONEncoder {
  static default({
    featureName = null,
    featureGroupName = null,
    roleName = null,
    userId = null,
    level = 'allow',
    priority = 0,
  } = {}) {
    function normalizeName(value, field) {
      if (value === null) return null

      if (typeof value !== 'string') {
        throw new Error(`Некорректное имя: ${field}`)
      }

      const name = value.trim()

      if (name.length > 255) {
        throw new Error(`Имя не должно превышать 255 символов: ${field}`)
      }

      return name || null
    }

    const feature = normalizeName(featureName, 'featureName')
    const group = normalizeName(featureGroupName, 'featureGroupName')
    const role = normalizeName(roleName, 'roleName')

    if ((feature !== null) === (group !== null)) {
      throw new Error('Выберите действие или группу действий')
    }

    if (userId !== null && (!Number.isSafeInteger(userId) || userId <= 0)) {
      throw new Error('Некорректный идентификатор пользователя')
    }

    if ((role !== null) === (userId !== null)) {
      throw new Error('Выберите роль или пользователя')
    }

    if (level !== 'allow' && level !== 'deny') {
      throw new Error('Некорректный уровень правила')
    }

    if (!Number.isInteger(priority) || priority < 0 || priority > 255) {
      throw new Error('Приоритет должен быть целым числом от 0 до 255')
    }

    return {
      featureName: feature,
      featureGroupName: group,
      roleName: role,
      userId,
      level,
      priority,
    }
  }
}
