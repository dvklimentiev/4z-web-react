import DocumentationCatalog from '../model/DocumentationCatalog'
import DocumentationLink from '../model/data/DocumentationLink'

function createCustomLinkId() {
  const randomUUID = globalThis.crypto?.randomUUID?.()

  if (randomUUID) {
    return `custom-${randomUUID}`
  }

  return `custom-${Date.now()}-${Math.random().toString(36).slice(2)}`
}

export default class DocumentationSettingsEditorPresenter {
  constructor({ manager, catalog = DocumentationCatalog, onChange } = {}) {
    if (
      !manager ||
      typeof manager.getState !== 'function' ||
      typeof manager.setAvailableLinks !== 'function' ||
      typeof manager.setCustomTitle !== 'function' ||
      typeof manager.setCustomUrl !== 'function' ||
      typeof manager.togglePreset !== 'function' ||
      typeof manager.addCustomLink !== 'function' ||
      typeof manager.removeCustomLink !== 'function' ||
      typeof manager.setError !== 'function'
    ) {
      throw new Error('Invalid documentation settings manager.')
    }

    if (!catalog || typeof catalog.getAll !== 'function') {
      throw new Error('Invalid documentation catalog.')
    }

    if (typeof onChange !== 'function') {
      throw new Error('Documentation settings onChange must be a function.')
    }

    this.manager = manager
    this.catalog = catalog
    this.onChange = onChange
    this.isInitialized = false
  }

  initialize() {
    if (this.isInitialized) {
      return
    }

    this.isInitialized = true

    this.manager.setAvailableLinks(this.catalog.getAll())
  }

  changeCustomTitle(title) {
    this.manager.setCustomTitle(title)
  }

  changeCustomUrl(url) {
    this.manager.setCustomUrl(url)
  }

  togglePreset(linkId) {
    try {
      this.manager.togglePreset(linkId)
      return this.emitSettings()
    } catch {
      this.manager.setError('Не удалось изменить выбранный документ.')

      return null
    }
  }

  addCustomLink() {
    const { customTitle, customUrl } = this.manager.getState()

    const title = customTitle.trim()
    const url = customUrl.trim()

    if (!title) {
      this.manager.setError('Введите название документа.')

      return null
    }

    if (!url) {
      this.manager.setError('Введите адрес документа.')

      return null
    }

    try {
      const link = new DocumentationLink({
        id: createCustomLinkId(),
        title,
        url,
      })

      this.manager.addCustomLink(link)
      this.emitSettings()

      return link
    } catch {
      this.manager.setError('Введите корректную ссылку HTTP или HTTPS.')

      return null
    }
  }

  removeCustomLink(linkId) {
    this.manager.removeCustomLink(linkId)
    return this.emitSettings()
  }

  emitSettings() {
    const state = this.manager.getState()

    const settings = {
      presetIds: [...state.selectedPresetIds],
      customLinks: state.customLinks.map((link) => ({
        id: link.id,
        title: link.title,
        url: link.url,
      })),
    }

    this.onChange(settings)

    return settings
  }
}
