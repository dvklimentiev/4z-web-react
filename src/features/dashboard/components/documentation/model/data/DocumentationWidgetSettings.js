import DocumentationLink from './DocumentationLink'

function normalizePresetIds(values) {
  if (!Array.isArray(values)) {
    return []
  }

  return [
    ...new Set(
      values
        .map((value) => (typeof value === 'string' ? value.trim() : ''))
        .filter(Boolean),
    ),
  ]
}

function normalizeCustomLinks(values) {
  if (!Array.isArray(values)) {
    return []
  }

  const linksById = new Map()

  values.forEach((value) => {
    try {
      const link =
        value instanceof DocumentationLink
          ? value
          : new DocumentationLink(value)

      if (!linksById.has(link.id)) {
        linksById.set(link.id, link)
      }
    } catch {
      // Одна повреждённая ссылка не должна ломать Dashboard.
    }
  })

  return [...linksById.values()]
}

export default class DocumentationWidgetSettings {
  constructor(data = {}) {
    this.presetIds = Object.freeze(normalizePresetIds(data.presetIds))

    this.customLinks = Object.freeze(normalizeCustomLinks(data.customLinks))

    Object.freeze(this)
  }

  hasPreset(id) {
    return this.presetIds.includes(String(id))
  }

  hasCustomLink(id) {
    return this.customLinks.some((link) => link.id === String(id))
  }
}
