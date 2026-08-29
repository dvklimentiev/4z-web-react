const LEVEL_NAMES = {
  0: 'Текущие данные',
  1: 'История',
  2: 'Долгая история',
}

function parseDate(value) {
  if (!value) {
    return null
  }

  const date =
    value instanceof Date
      ? new Date(value.getTime())
      : new Date(String(value).replace(' ', 'T'))

  return Number.isNaN(date.getTime()) ? null : date
}

function formatDate(value) {
  const date = parseDate(value)

  if (!date) {
    return value ? String(value) : '—'
  }

  return date.toLocaleString('ru-RU', {
    day: '2-digit',
    month: '2-digit',
    year: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
    second: '2-digit',
    hour12: false,
  })
}

function formatValue(value) {
  if (value === null || value === undefined || value === '') {
    return '—'
  }

  return String(value)
}

function createParameters(proxy, reportSettings) {
  const configuredParameters = Array.isArray(reportSettings?.parameters)
    ? reportSettings.parameters
    : []

  if (configuredParameters.length) {
    return configuredParameters.map((parameter) => ({
      id: parameter.id,
      name: parameter.name || `Параметр ${parameter.id}`,
    }))
  }

  const ids = Array.isArray(proxy?.ids) ? proxy.ids : []
  const names = Array.isArray(proxy?.names) ? proxy.names : []

  return ids.map((id, index) => ({
    id,
    name: names[index] || `Параметр ${id}`,
  }))
}

export default class DatasetPDFReportBuilder {
  build({
    dataset,
    proxy,
    rows = [],
    settings: reportSettings = null,
    wasTruncated = false,
  } = {}) {
    if (!dataset) {
      throw new Error('Dataset is required for PDF report.')
    }

    if (!proxy) {
      throw new Error('Dataset proxy is required for PDF report.')
    }

    const parameters = createParameters(proxy, reportSettings)
    const sourceRows = Array.isArray(rows) ? rows : []

    const reportRows = sourceRows.map((row) => ({
      time: formatDate(row?.time),

      values: parameters.map((parameter) => formatValue(row?.[parameter.id])),
    }))

    return {
      title:
        typeof reportSettings?.reportTitle === 'string' &&
        reportSettings.reportTitle.trim()
          ? reportSettings.reportTitle.trim()
          : 'Отчёт по аналитическим данным',

      dataset: {
        id: dataset.id,
        name: dataset.name || 'Без названия',
        description: dataset.description || '—',
      },

      period: {
        start: formatDate(reportSettings?.dateStart ?? proxy.dateStart),

        finish: formatDate(reportSettings?.dateFinish ?? proxy.dateFinish),
      },

      settings: {
        level:
          LEVEL_NAMES[Number(proxy.level)] || `Уровень ${proxy.level ?? '—'}`,

        aggregate: proxy.aggregate || '—',

        frequency:
          proxy.frequency === null || proxy.frequency === undefined
            ? '—'
            : String(proxy.frequency),
      },

      parameters,
      rows: reportRows,

      summary: {
        rowCount: reportRows.length,
        wasTruncated: Boolean(wasTruncated),
      },

      generatedAt: formatDate(new Date()),
      hasData: reportRows.length > 0,
    }
  }
}
