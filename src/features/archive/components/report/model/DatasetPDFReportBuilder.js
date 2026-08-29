import {
  getIntlLocale,
  translate,
} from '../../../../../shared/lib/localization'

const LEVEL_KEYS = {
  0: 'current',
  1: 'history',
  2: 'longHistory',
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

function formatDate(value, locale) {
  const date = parseDate(value)

  if (!date) {
    return value ? String(value) : '—'
  }

  return date.toLocaleString(getIntlLocale(locale), {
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

function createParameters(proxy, reportSettings, t) {
  const configuredParameters = Array.isArray(reportSettings?.parameters)
    ? reportSettings.parameters
    : []

  if (configuredParameters.length) {
    return configuredParameters.map((parameter) => ({
      id: parameter.id,
      name:
        parameter.name ||
        t('archive.parameters.defaultName', { id: parameter.id }),
    }))
  }

  const ids = Array.isArray(proxy?.ids) ? proxy.ids : []
  const names = Array.isArray(proxy?.names) ? proxy.names : []

  return ids.map((id, index) => ({
    id,
    name: names[index] || t('archive.parameters.defaultName', { id }),
  }))
}

export default class DatasetPDFReportBuilder {
  build({
    locale,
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

    const t = (key, parameters) => translate(locale, key, parameters)

    const parameters = createParameters(proxy, reportSettings, t)
    const sourceRows = Array.isArray(rows) ? rows : []

    const reportRows = sourceRows.map((row) => ({
      time: formatDate(row?.time, locale),

      values: parameters.map((parameter) => formatValue(row?.[parameter.id])),
    }))

    const levelKey = LEVEL_KEYS[Number(proxy.level)]

    return {
      title:
        typeof reportSettings?.reportTitle === 'string' &&
        reportSettings.reportTitle.trim()
          ? reportSettings.reportTitle.trim()
          : t('archive.report.defaults.title'),

      dataset: {
        id: dataset.id,
        name: dataset.name || t('archive.report.defaults.datasetName'),
        description: dataset.description || '—',
      },

      period: {
        start: formatDate(reportSettings?.dateStart ?? proxy.dateStart, locale),

        finish: formatDate(
          reportSettings?.dateFinish ?? proxy.dateFinish,
          locale,
        ),
      },

      settings: {
        level: levelKey
          ? t(`archive.report.levels.${levelKey}`)
          : t('archive.report.levels.unknown', {
              level: proxy.level ?? '—',
            }),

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

      generatedAt: formatDate(new Date(), locale),
      hasData: reportRows.length > 0,
    }
  }
}
