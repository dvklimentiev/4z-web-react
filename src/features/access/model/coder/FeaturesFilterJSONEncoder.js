export default class FeaturesFilterJSONEncoder {
  static default({ search = '', groupId = null, page = 0 } = {}) {
    if (typeof search !== 'string') {
      throw new Error('Поисковая строка должна быть строкой')
    }

    if (!Number.isInteger(page) || page < 0) {
      throw new Error('Некорректный номер страницы')
    }

    if (groupId !== null && (!Number.isSafeInteger(groupId) || groupId <= 0)) {
      throw new Error('Некорректный идентификатор группы действий')
    }

    return {
      search: search.trim() || null,
      groupId,
      page,
    }
  }
}
