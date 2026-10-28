export default class FeatureGroupsFilterJSONEncoder {
  static default({ search = '', page = 0 } = {}) {
    if (typeof search !== 'string') {
      throw new Error('Поисковая строка должна быть строкой')
    }

    if (!Number.isSafeInteger(page) || page < 0) {
      throw new Error('Некорректный номер страницы групп действий')
    }

    return {
      search: search.trim() || null,
      page,
    }
  }
}
