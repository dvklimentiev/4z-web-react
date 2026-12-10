import DatasetProxy from '../../../model/data/DatasetProxy'

const DEFAULT_PAGE_SIZE = 100
const DEFAULT_MAX_ROWS = 5000

function createReportError(code) {
  const error = new Error()

  error.code = code

  return error
}

function copyProxy(source) {
  const proxy = Object.assign(new DatasetProxy(), source)

  proxy.ids = Array.isArray(source?.ids) ? [...source.ids] : []
  proxy.names = Array.isArray(source?.names) ? [...source.names] : []

  return proxy
}

function getRowTime(row) {
  if (!row?.time) {
    return null
  }

  const date = new Date(String(row.time).replace(' ', 'T'))
  const time = date.getTime()

  return Number.isFinite(time) ? time : null
}

function sortRowsByTime(rows) {
  return rows
    .map((row, index) => ({
      row,
      index,
      time: getRowTime(row),
    }))
    .sort((left, right) => {
      if (left.time !== null && right.time !== null) {
        return left.time - right.time || left.index - right.index
      }

      if (left.time !== null) {
        return -1
      }

      if (right.time !== null) {
        return 1
      }

      return left.index - right.index
    })
    .map((item) => item.row)
}

function validateSettings(settings) {
  if (
    !settings ||
    typeof settings !== 'object' ||
    Array.isArray(settings) ||
    !Array.isArray(settings.parameters) ||
    !settings.parameters.length
  ) {
    throw createReportError('invalidSettings')
  }
}

export default class DatasetReportExportModel {
  constructor({ archiveManager, maxRows = DEFAULT_MAX_ROWS } = {}) {
    if (!archiveManager || typeof archiveManager.getValues !== 'function') {
      throw new Error('Invalid archive manager for report export.')
    }

    const normalizedMaxRows = Math.trunc(Number(maxRows))

    if (!Number.isFinite(normalizedMaxRows) || normalizedMaxRows <= 0) {
      throw new Error('Invalid maximum report row count.')
    }

    this.archiveManager = archiveManager
    this.maxRows = normalizedMaxRows
  }

  createExportProxy(sourceProxy, settings) {
    if (!(sourceProxy instanceof DatasetProxy)) {
      throw new Error('Dataset report export requires a DatasetProxy.')
    }

    validateSettings(settings)

    const proxy = copyProxy(sourceProxy)

    proxy.ids = settings.parameters.map((parameter) => Number(parameter.id))

    proxy.names = settings.parameters.map((parameter) => parameter.name)

    proxy.dateStart = settings.dateStart
    proxy.dateFinish = settings.dateFinish

    proxy.page = 0

    const pageSize = Math.trunc(Number(proxy.offset))

    proxy.offset =
      Number.isFinite(pageSize) && pageSize > 0 ? pageSize : DEFAULT_PAGE_SIZE

    return proxy
  }

  async load(sourceProxy, settings, { onProgress } = {}) {
    const exportProxy = this.createExportProxy(sourceProxy, settings)
    onProgress?.(5)

    const rows = []
    let page = 0
    let wasTruncated = false

    while (rows.length < this.maxRows) {
      const pageProxy = copyProxy(exportProxy)
      pageProxy.page = page

      const pageRows = await this.archiveManager.getValues(pageProxy)

      if (!Array.isArray(pageRows)) {
        throw createReportError('invalidData')
      }

      const availableRowCount = this.maxRows - rows.length

      rows.push(...pageRows.slice(0, availableRowCount))

      const loadedPages = page + 1

      const estimatedProgress =
        5 + Math.round((50 * loadedPages) / (loadedPages + 2))

      onProgress?.(estimatedProgress)

      if (rows.length >= this.maxRows) {
        wasTruncated = true
        break
      }

      if (pageRows.length < pageProxy.offset) {
        break
      }

      page += 1
    }

    const sortedRows = sortRowsByTime(rows)

    onProgress?.(60)

    return {
      proxy: exportProxy,
      rows: sortedRows,
      wasTruncated,
    }
  }
}
