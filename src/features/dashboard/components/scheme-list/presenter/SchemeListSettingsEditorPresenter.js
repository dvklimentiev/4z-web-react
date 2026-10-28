import { SchemesFilter } from '../../../../schemes'

export default class SchemeListSettingsEditorPresenter {
  constructor({ manager, schemesManager, unitId, onChange }) {
    if (
      !manager ||
      typeof manager.subscribe !== 'function' ||
      typeof manager.getState !== 'function' ||
      typeof manager.startLoading !== 'function' ||
      typeof manager.finishLoading !== 'function' ||
      typeof manager.failLoading !== 'function' ||
      typeof manager.setSearch !== 'function' ||
      typeof manager.toggleScheme !== 'function'
    ) {
      throw new Error('Invalid scheme list settings manager.')
    }

    if (!schemesManager || typeof schemesManager.find !== 'function') {
      throw new Error('Invalid schemes manager.')
    }

    if (typeof onChange !== 'function') {
      throw new Error('Scheme list settings onChange must be a function.')
    }

    this.manager = manager
    this.schemesManager = schemesManager
    this.unitId = unitId
    this.onChange = onChange

    this.isInitialized = false
    this.requestId = 0
  }

  subscribe(listener) {
    return this.manager.subscribe(listener)
  }

  getState() {
    return this.manager.getState()
  }

  setOnChange(onChange) {
    if (typeof onChange !== 'function') {
      throw new Error('Scheme list settings onChange must be a function.')
    }

    this.onChange = onChange
  }

  initialize() {
    if (this.isInitialized) {
      return
    }

    this.isInitialized = true

    return this.load()
  }

  async load() {
    const requestId = ++this.requestId

    this.manager.startLoading()

    try {
      const unitId = Number(this.unitId)

      if (!Number.isFinite(unitId) || unitId <= 0) {
        this.manager.failLoading(null, 'unitRequired')
        return []
      }

      const filter = new SchemesFilter({
        unit: unitId,
        page: 0,
      })

      const items = await this.schemesManager.find(filter)

      if (requestId !== this.requestId) {
        return []
      }

      this.manager.finishLoading(items)

      return items
    } catch (error) {
      if (requestId !== this.requestId) {
        return []
      }

      this.manager.failLoading(error, 'load')

      return []
    }
  }

  changeSearch(search) {
    this.manager.setSearch(search)
  }

  toggleScheme(schemeId) {
    const selectedIds = this.manager.toggleScheme(schemeId)

    this.onChange({
      schemeIds: selectedIds,
    })

    return selectedIds
  }

  getVisibleItems() {
    const { items, search } = this.manager.getState()

    const normalizedSearch = search.trim().toLowerCase()

    if (!normalizedSearch) {
      return items
    }

    return items.filter((item) =>
      [item.name, item.description]
        .filter(Boolean)
        .some((value) => value.toLowerCase().includes(normalizedSearch)),
    )
  }

  dispose() {
    this.requestId += 1
    this.isInitialized = false
  }
}
