import DocumentationLink from './data/DocumentationLink'

const DOCUMENTATION_LINKS = Object.freeze([
  new DocumentationLink({
    id: 'chelzeo-site',
    titleKey: 'dashboard.documentation.presets.chelzeoSite',
    url: 'https://www.chelzeo.ru/',
  }),
])

export default class DocumentationCatalog {
  static getAll() {
    return DOCUMENTATION_LINKS
  }

  static findById(id) {
    const normalizedId = String(id)

    return DOCUMENTATION_LINKS.find((link) => link.id === normalizedId) ?? null
  }

  static getSelected(ids) {
    if (!Array.isArray(ids)) {
      return []
    }

    const selectedIds = new Set(ids.map(String))

    return DOCUMENTATION_LINKS.filter((link) => selectedIds.has(link.id))
  }
}
