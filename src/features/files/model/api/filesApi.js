import AJWSQuery from '@/core/networkLayer/wss/AJWSQuery'
import { filesRequest } from './filesRequest'
import FilesFilterJSONEncoder from '../coder/FilesFilterJSONEncoder'
import FileJSONDecoder from '../coder/FileJSONDecoder'
import FileUploadJSONEncoder from '../coder/FileUploadJSONEncoder'
import FileCodeJSONEncoder from '../coder/FileCodeJSONEncoder'
import { getFileUrl } from '../service/fileActions'

export default class FilesApi {
  constructor(connector) {
    if (!(connector instanceof AJWSQuery)) {
      throw new Error('Для FilesApi требуется экземпляр AJWSQuery')
    }

    this.connector = connector
  }

  async find(filter = {}) {
    const request = FilesFilterJSONEncoder.default(filter)

    const data = await filesRequest(
      this.connector,
      'files.list',
      request,
      'Не удалось загрузить список файлов',
    )

    return FileJSONDecoder.parseList(data)
  }

  async findAll(filter = {}, { signal } = {}) {
    const files = new Map()
    const limit = 50
    let offset = 0

    while (true) {
      signal?.throwIfAborted()

      const batch = await this.find({ ...filter, limit, offset })
      signal?.throwIfAborted()

      if (batch.length === 0) return [...files.values()]

      const previousSize = files.size
      for (const file of batch) {
        files.set(file.code, file)
      }

      if (files.size === previousSize) {
        throw new Error('Сервер вернул повторную порцию файлов')
      }

      offset += batch.length
    }
  }

  async getDownloadUrl(code) {
    const request = FileCodeJSONEncoder.default(code)

    const data = await filesRequest(
      this.connector,
      'files.token',
      request,
      'Не удалось получить актуальную ссылку на файл',
    )

    if (data?.code !== request.code) {
      throw new Error('Сервер не подтвердил код запрошенного файла')
    }

    const url = getFileUrl(data)

    if (!url) {
      throw new Error('Сервер вернул некорректную ссылку на оригинал файла')
    }

    return url
  }

  async remove(code) {
    const request = FileCodeJSONEncoder.default(code)

    const data = await filesRequest(
      this.connector,
      'files.delete',
      request,
      'Не удалось удалить файл',
    )

    if (data?.ok !== true || data.code !== request.code) {
      throw Object.assign(new Error('Сервер не подтвердил удаление файла'), {
        code: 'FILE_DELETE_UNCONFIRMED',
      })
    }

    return data
  }

  async upload(file, options = {}) {
    const request = await FileUploadJSONEncoder.default(file, options)

    const data = await filesRequest(
      this.connector,
      'files.upload',
      request,
      'Не удалось загрузить файл',
      120000,
    )

    try {
      return FileJSONDecoder.parse(data)
    } catch (cause) {
      throw Object.assign(
        new Error('Сервер не подтвердил результат загрузки'),
        {
          code: 'FILE_UPLOAD_UNCONFIRMED',
          cause,
        },
      )
    }
  }
}
