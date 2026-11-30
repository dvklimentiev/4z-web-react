const allowedCategories = ['image', 'doc', 'archive']

export default class FilesFilterJSONEncoder {
  static default({ category = null, q = '', limit = 50, offset = 0 } = {}) {
    if (category !== null && !allowedCategories.includes(category)) {
      throw new Error('Некорректная категория файлов')
    }

    if (typeof q !== 'string') {
      throw new Error('Поисковая строка должна быть строкой')
    }

    if (!Number.isSafeInteger(limit) || limit <= 0) {
      throw new Error('Некорректный размер страницы')
    }

    if (!Number.isSafeInteger(offset) || offset < 0) {
      throw new Error('Некорректное смещение списка')
    }

    const request = {
      limit,
      offset,
    }

    if (category !== null) {
      request.category = category
    }

    const search = q.trim()

    if (search) {
      request.q = search
    }

    return request
  }
}
