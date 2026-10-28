export default class FeatureJSONEncoder {
  static default({ name, fullName = '', description = '' } = {}) {
    if (typeof name !== 'string' || !name.trim()) {
      throw new Error('Укажите машинное имя действия')
    }

    const normalizedName = name.trim()

    if (normalizedName.length > 255) {
      throw new Error('Машинное имя не должно превышать 255 символов')
    }

    if (fullName !== null && typeof fullName !== 'string') {
      throw new Error('Название действия должно быть строкой')
    }

    const normalizedFullName = fullName?.trim() || null

    if (normalizedFullName && normalizedFullName.length > 255) {
      throw new Error('Название не должно превышать 255 символов')
    }

    if (description !== null && typeof description !== 'string') {
      throw new Error('Описание действия должно быть строкой')
    }

    return {
      name: normalizedName,
      fullName: normalizedFullName,
      description: description?.trim() || null,
    }
  }
}
