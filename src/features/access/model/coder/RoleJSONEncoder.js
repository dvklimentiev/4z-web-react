export default class RoleJSONEncoder {
  static default({ name, description = '' }) {
    if (typeof name !== 'string' || !name.trim()) {
      throw new Error('Укажите название роли')
    }

    if (description !== null && typeof description !== 'string') {
      throw new Error('Описание роли должно быть строкой')
    }

    return {
      name: name.trim(),
      description: description?.trim() || null,
    }
  }
}
