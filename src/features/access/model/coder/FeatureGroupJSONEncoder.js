export default class FeatureGroupJSONEncoder {
  static default({ name, fullName = '' } = {}) {
    if (typeof name !== 'string' || !name.trim()) {
      throw new Error('Укажите машинное имя группы')
    }

    const normalizedName = name.trim()

    if (normalizedName.length > 255) {
      throw new Error('Машинное имя группы не должно превышать 255 символов')
    }

    if (fullName !== null && typeof fullName !== 'string') {
      throw new Error('Название группы должно быть строкой')
    }

    const normalizedFullName = fullName?.trim() || null

    if (normalizedFullName && normalizedFullName.length > 255) {
      throw new Error('Название группы не должно превышать 255 символов')
    }

    return {
      name: normalizedName,
      fullName: normalizedFullName,
    }
  }
}
