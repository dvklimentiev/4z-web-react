import SchemeListSettings from './data/SchemeListSettings'
import SchemeListSettingsEditorState from './SchemeListSettingsEditorState'
import { createErrorState } from '../../../../../shared/lib/errorState'

export default class SchemeListSettingsEditorManager {
  constructor(settings = {}) {
    this.state = new SchemeListSettingsEditorState(settings)

    this.snapshot = this.createSnapshot()
    this.listeners = new Set()
  }

  createSnapshot() {
    return {
      items: [...this.state.items],
      selectedIds: [...this.state.selectedIds],
      search: this.state.search,
      isLoading: this.state.isLoading,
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

  startLoading() {
    this.state.isLoading = true
    this.state.error = null
    this.commit()
  }

  finishLoading(items) {
    this.state.items = Array.isArray(items) ? items : []

    this.state.isLoading = false
    this.state.error = null
    this.commit()
  }

  failLoading(error, fallbackCode = 'load') {
    this.state.items = []
    this.state.isLoading = false
    this.state.error = createErrorState(error, fallbackCode)
    this.commit()
  }

  setSearch(search) {
    this.state.search = typeof search === 'string' ? search : ''

    this.commit()
  }

  setSelectedIds(selectedIds) {
    const settings = new SchemeListSettings({
      schemeIds: selectedIds,
    })

    this.state.selectedIds = [...settings.schemeIds]

    this.commit()
  }

  toggleScheme(schemeId) {
    const id = Number(schemeId)

    if (!Number.isFinite(id) || id <= 0) {
      throw new Error('Invalid scheme id.')
    }

    const selectedIds = new Set(this.state.selectedIds)

    if (selectedIds.has(id)) {
      selectedIds.delete(id)
    } else {
      selectedIds.add(id)
    }

    this.state.selectedIds = [...selectedIds]

    this.commit()

    return [...this.state.selectedIds]
  }
}
