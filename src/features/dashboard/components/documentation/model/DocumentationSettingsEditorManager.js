import DocumentationLink from './data/DocumentationLink'
import DocumentationSettingsEditorState from './DocumentationSettingsEditorState'
import { createErrorState } from '../../../../../shared/lib/errorState'

export default class DocumentationSettingsEditorManager {
  constructor(settings = {}) {
    this.state = new DocumentationSettingsEditorState(settings)

    this.snapshot = this.createSnapshot()
    this.listeners = new Set()
  }

  createSnapshot() {
    return {
      availableLinks: [...this.state.availableLinks],
      selectedPresetIds: [...this.state.selectedPresetIds],
      customLinks: [...this.state.customLinks],
      customTitle: this.state.customTitle,
      customUrl: this.state.customUrl,
      error: this.state.error,
    }
  }

  subscribe(listener) {
    this.listeners.add(listener)

    return () => {
      this.listeners.delete(listener)
    }
  }

  getState() {
    return this.snapshot
  }

  commit() {
    this.snapshot = this.createSnapshot()
    this.listeners.forEach((listener) => listener())
  }

  setAvailableLinks(links) {
    this.state.availableLinks = Array.isArray(links)
      ? links.filter((link) => link instanceof DocumentationLink)
      : []

    this.commit()
  }

  setCustomTitle(title) {
    this.state.customTitle = typeof title === 'string' ? title : ''

    this.state.error = null
    this.commit()
  }

  setCustomUrl(url) {
    this.state.customUrl = typeof url === 'string' ? url : ''

    this.state.error = null
    this.commit()
  }

  togglePreset(linkId) {
    const id = String(linkId).trim()

    const linkExists = this.state.availableLinks.some((link) => link.id === id)

    if (!linkExists) {
      throw new Error('Documentation link does not exist.')
    }

    const selectedIds = new Set(this.state.selectedPresetIds)

    if (selectedIds.has(id)) {
      selectedIds.delete(id)
    } else {
      selectedIds.add(id)
    }

    this.state.selectedPresetIds = [...selectedIds]
    this.state.error = null
    this.commit()

    return [...this.state.selectedPresetIds]
  }

  addCustomLink(link) {
    if (!(link instanceof DocumentationLink)) {
      throw new Error('Custom link must be a DocumentationLink.')
    }

    const linkExists = this.state.customLinks.some(
      (item) => item.id === link.id,
    )

    if (linkExists) {
      throw new Error('Documentation link id already exists.')
    }

    this.state.customLinks = [...this.state.customLinks, link]

    this.state.customTitle = ''
    this.state.customUrl = ''
    this.state.error = null
    this.commit()

    return [...this.state.customLinks]
  }

  removeCustomLink(linkId) {
    const id = String(linkId)

    this.state.customLinks = this.state.customLinks.filter(
      (link) => link.id !== id,
    )

    this.state.error = null
    this.commit()

    return [...this.state.customLinks]
  }

  setError(error, fallbackCode = 'update') {
    this.state.error = createErrorState(error, fallbackCode)

    this.commit()
  }
}
