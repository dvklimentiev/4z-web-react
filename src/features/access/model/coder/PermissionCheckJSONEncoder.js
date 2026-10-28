export default class PermissionCheckJSONEncoder {
  static default({ featureName }) {
    if (typeof featureName !== 'string' || !featureName.trim()) {
      throw new Error('Укажите название действия для проверки права')
    }

    return {
      featureName: featureName.trim(),
    }
  }
}
