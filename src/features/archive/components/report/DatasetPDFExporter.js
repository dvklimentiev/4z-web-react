function buildPDFInWorker(report, locale) {
  return new Promise((resolve, reject) => {
    const worker = new Worker(
      new URL('./datasetPDF.worker.js', import.meta.url),
      { type: 'module' },
    )

    function cleanup() {
      worker.onmessage = null
      worker.onerror = null
      worker.onmessageerror = null
      worker.terminate()
    }

    function fail(error) {
      cleanup()
      reject(error)
    }

    worker.onmessage = ({ data }) => {
      if (data.type === 'success') {
        cleanup()
        resolve(data.blob)
      } else {
        fail(new Error(data.message || 'Failed to generate PDF.'))
      }
    }

    worker.onerror = (event) => {
      event.preventDefault()

      fail(new Error(event.message || 'PDF worker failed.'))
    }

    worker.onmessageerror = () => {
      fail(new Error('Failed to receive PDF from worker.'))
    }

    try {
      worker.postMessage({ report, locale })
    } catch (error) {
      fail(error)
    }
  })
}

function sanitizeFileName(value) {
  const name = typeof value === 'string' ? value.trim() : ''

  const sanitized = (name || 'dataset')
    .replaceAll('/', '_')
    .replaceAll('\\', '_')
    .replace(/[<>:"|?*]/g, '_')
    .replace(/[. ]+$/g, '')

  return sanitized || 'dataset'
}

function formatFileDate(value) {
  const date = value instanceof Date ? value : new Date(value)

  const pad = (number) => String(number).padStart(2, '0')

  return (
    `${date.getFullYear()}-` +
    `${pad(date.getMonth() + 1)}-` +
    `${pad(date.getDate())}`
  )
}

function createFileName(datasetName, configuredFileName) {
  const configuredName =
    typeof configuredFileName === 'string'
      ? configuredFileName.trim().replace(/\.pdf$/i, '')
      : ''

  if (configuredName) {
    return `${sanitizeFileName(configuredName)}.pdf`
  }

  const name = sanitizeFileName(datasetName)
  const date = formatFileDate(new Date())

  return `${name}_${date}.pdf`
}

function downloadBlob(blob, fileName) {
  const url = URL.createObjectURL(blob)
  const link = document.createElement('a')

  link.href = url
  link.download = fileName

  document.body.appendChild(link)

  try {
    link.click()
  } finally {
    link.remove()

    window.setTimeout(() => {
      URL.revokeObjectURL(url)
    }, 1000)
  }
}

export default class DatasetPDFExporter {
  constructor({ reportBuilder } = {}) {
    if (!reportBuilder || typeof reportBuilder.build !== 'function') {
      throw new Error('Invalid PDF report builder.')
    }

    this.reportBuilder = reportBuilder
  }

  async export({
    locale,
    dataset,
    proxy,
    rows = [],
    settings = null,
    wasTruncated = false,
  } = {}) {
    const report = this.reportBuilder.build({
      locale,
      dataset,
      proxy,
      rows,
      settings,
      wasTruncated,
    })

    const blob = await buildPDFInWorker(report, locale)

    downloadBlob(blob, createFileName(report.dataset.name, settings?.fileName))

    return true
  }
}
