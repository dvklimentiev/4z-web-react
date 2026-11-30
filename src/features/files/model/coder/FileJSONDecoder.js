const allowedCategories = ['image', 'doc', 'archive']

export default class FileJSONDecoder {
  static parse(data) {
    if (!data || typeof data !== 'object' || Array.isArray(data)) {
      throw new Error('Сервер вернул некорректные данные файла')
    }

    for (const field of ['code', 'name', 'type', 'url']) {
      if (typeof data[field] !== 'string' || !data[field].trim()) {
        throw new Error(`Сервер вернул некорректное поле файла: ${field}`)
      }
    }

    if (!Number.isSafeInteger(data.size) || data.size < 0) {
      throw new Error('Сервер вернул некорректный размер файла')
    }

    if (!allowedCategories.includes(data.category)) {
      throw new Error('Сервер вернул некорректную категорию файла')
    }

    for (const field of ['ext', 'created', 'urlPreview']) {
      if (data[field] != null && typeof data[field] !== 'string') {
        throw new Error(`Сервер вернул некорректное поле файла: ${field}`)
      }
    }

    return {
      code: data.code,
      name: data.name,
      type: data.type,
      ext: data.ext ?? '',
      size: data.size,
      category: data.category,
      created: data.created ?? null,
      url: data.url,
      urlPreview: data.urlPreview || null,
    }
  }

  static parseList(data) {
    if (!data || typeof data !== 'object' || !Array.isArray(data.items)) {
      throw new Error('Сервер вернул неверный формат списка файлов')
    }

    return data.items.map((item) => FileJSONDecoder.parse(item))
  }
}
