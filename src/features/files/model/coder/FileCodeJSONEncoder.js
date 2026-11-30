export default class FileCodeJSONEncoder {
  static default(code) {
    if (typeof code !== 'string' || !code.trim()) {
      throw new Error('Некорректный идентификатор файла')
    }

    return { code: code.trim() }
  }
}
