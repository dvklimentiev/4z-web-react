import * as XLSX from 'xlsx'

function getFileName(value) {
  const name = typeof value === 'string' ? value.trim() : ''

  const sanitized = (name || 'dataset')
    .replaceAll('/', '_')
    .replaceAll('\\', '_')
    .replace(/[<>:"|?*]/g, '_')
    .replace(/[. ]+$/g, '')

  return sanitized || 'dataset'
}

function normalizeDate(value) {
  if (!value) {
    return ''
  }

  const date = new Date(value)

  if (Number.isNaN(date.getTime())) {
    return value
  }

  date.setMilliseconds(0)

  return date
}

export default class DatasetXLSXExporter {
  export({ dataset, proxy, rows } = {}) {
    if (!Array.isArray(rows) || !rows.length) {
      return false
    }

    const ids = Array.isArray(proxy?.ids) ? proxy.ids : []

    const names = Array.isArray(proxy?.names) ? proxy.names : []

    const data = [
      ['time', ...ids.map((id, index) => names[index] || `Параметр ${id}`)],

      ...rows.map((row) => [
        normalizeDate(row.time),
        ...ids.map((id) => row[id] ?? ''),
      ]),
    ]

    const worksheet = XLSX.utils.aoa_to_sheet(data, {
      cellDates: true,
    })

    rows.forEach((_, index) => {
      const address = XLSX.utils.encode_cell({
        r: index + 1,
        c: 0,
      })

      if (worksheet[address]) {
        worksheet[address].z = 'yyyy-mm-dd hh:mm:ss'
      }
    })

    const workbook = XLSX.utils.book_new()

    XLSX.utils.book_append_sheet(workbook, worksheet, 'Аналитика')

    XLSX.writeFile(workbook, `${getFileName(dataset?.name)}.xlsx`)

    return true
  }
}
