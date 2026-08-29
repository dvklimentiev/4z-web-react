function getRequiredText(value, fieldName) {
  const text = typeof value === 'string' ? value.trim() : ''

  if (!text) {
    throw new Error(`Documentation link ${fieldName} is required.`)
  }

  return text
}

function getOptionalText(value) {
  return typeof value === 'string' ? value.trim() : ''
}

function normalizeUrl(value) {
  const source = getRequiredText(value, 'url')

  const urlSource = /^[a-z][a-z\d+.-]*:\/\//i.test(source)
    ? source
    : `https://${source}`

  const url = new URL(urlSource)

  if (!['http:', 'https:'].includes(url.protocol)) {
    throw new Error('Documentation link must use http or https.')
  }

  return url.toString()
}

export default class DocumentationLink {
  constructor(data = {}) {
    this.id = getRequiredText(data.id, 'id')

    this.title = getOptionalText(data.title)
    this.titleKey = getOptionalText(data.titleKey)

    if (!this.title && !this.titleKey) {
      throw new Error('Documentation link title or titleKey is required.')
    }

    this.url = normalizeUrl(data.url)

    Object.freeze(this)
  }
}
