import { createElement } from 'react'
import { pdf } from '@react-pdf/renderer'
import DatasetPDFDocument from './ui/DatasetPDFDocument'

self.onmessage = async ({ data }) => {
  try {
    const pdfDocument = createElement(DatasetPDFDocument, {
      locale: data.locale,
      report: data.report,
    })

    const blob = await pdf(pdfDocument).toBlob()

    self.postMessage({
      type: 'success',
      blob,
    })
  } catch (error) {
    self.postMessage({
      type: 'error',
      message: error?.message || 'Failed to generate PDF.',
    })
  }
}
