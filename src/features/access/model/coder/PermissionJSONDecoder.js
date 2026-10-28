export default class PermissionJSONDecoder {
  static parse(data) {
    if (!data || typeof data !== 'object' || Array.isArray(data)) {
      throw new Error('Сервер вернул некорректные данные проверки права')
    }

    if (data.result !== 0 && data.result !== 1) {
      throw new Error('Сервер вернул некорректный результат проверки права')
    }

    if (!['allow', 'deny', 'default'].includes(data.reason)) {
      throw new Error('Сервер вернул некорректную причину решения')
    }

    return {
      result: data.result,
      reason: data.reason,
      priority: data.priority ?? null,
      ruleId: data.ruleId ?? null,
      source: data.source ?? null,
      subject: data.subject ?? null,
    }
  }
}
