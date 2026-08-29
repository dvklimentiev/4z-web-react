import DocumentationCatalog from '../model/DocumentationCatalog'
import DocumentationWidgetSettings from '../model/data/DocumentationWidgetSettings'

export default class DocumentationWidgetPresenter {
  constructor({ manager, catalog = DocumentationCatalog } = {}) {
    if (
      !manager ||
      typeof manager.setLinks !== 'function' ||
      typeof manager.setError !== 'function'
    ) {
      throw new Error('Invalid documentation widget manager.')
    }

    if (!catalog || typeof catalog.getSelected !== 'function') {
      throw new Error('Invalid documentation catalog.')
    }

    this.manager = manager
    this.catalog = catalog
  }

  initialize(settings = {}) {
    try {
      const normalizedSettings =
        settings instanceof DocumentationWidgetSettings
          ? settings
          : new DocumentationWidgetSettings(settings)

      const presetLinks = this.catalog.getSelected(normalizedSettings.presetIds)

      const linksById = new Map()

      presetLinks.forEach((link) => {
        linksById.set(link.id, link)
      })

      normalizedSettings.customLinks.forEach((link) => {
        if (!linksById.has(link.id)) {
          linksById.set(link.id, link)
        }
      })

      this.manager.setLinks([...linksById.values()])
    } catch {
      this.manager.setError(null, 'initialize')
    }
  }
}
