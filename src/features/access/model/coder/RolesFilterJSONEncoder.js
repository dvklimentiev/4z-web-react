export default class RolesFilterJSONEncoder {
  static default({ search = '', page = 0 } = {}) {
    if (typeof search !== 'string') {
      throw new Error('Поисковая строка должна быть строкой')
    }

    if (!Number.isInteger(page) || page < 0) {
      throw new Error('Некорректный номер страницы')
    }

    return {
      search: search.trim() || null,
      page,
    }
  }
}
