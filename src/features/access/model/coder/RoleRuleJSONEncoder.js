export default class RoleRuleJSONEncoder {
  static default({
    featureName,
    roleName,
    level = 'allow',
    priority = 0,
  } = {}) {
    if (typeof featureName !== 'string' || !featureName.trim()) {
      throw new Error('Выберите действие')
    }

    if (typeof roleName !== 'string' || !roleName.trim()) {
      throw new Error('Не указано имя роли')
    }

    if (level !== 'allow' && level !== 'deny') {
      throw new Error('Некорректный уровень правила')
    }

    if (!Number.isInteger(priority) || priority < 0 || priority > 255) {
      throw new Error('Приоритет должен быть целым числом от 0 до 255')
    }

    return {
      featureName: featureName.trim(),
      featureGroupName: null,
      roleName: roleName.trim(),
      userId: null,
      level,
      priority,
    }
  }
}
