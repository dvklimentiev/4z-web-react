import { SchemesFilter } from '../../../../schemes'
import SchemeListSettings from '../model/data/SchemeListSettings'

function getErrorMessage(error) {
  return error instanceof Error ? error.message : 'Не удалось загрузить схемы'
}

export default class SchemeListWidgetPresenter {
  constructor({ manager, schemesManager, settings, unitId }) {
    if (
      !manager ||
      typeof manager.startLoading !== 'function' ||
      typeof manager.finishLoading !== 'function' ||
      typeof manager.failLoading !== 'function'
    ) {
      throw new Error('Invalid scheme list widget manager.')
    }

    if (!schemesManager || typeof schemesManager.find !== 'function') {
      throw new Error('Invalid schemes manager.')
    }

    if (!(settings instanceof SchemeListSettings)) {
      throw new Error('Settings must be a SchemeListSettings.')
    }

    this.manager = manager
    this.schemesManager = schemesManager
    this.settings = settings
    this.unitId = unitId

    this.isInitialized = false
    this.requestId = 0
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
        throw new Error('Не указано подразделение для загрузки схем')
      }

      const filter = new SchemesFilter({
        unit: unitId,
        page: 0,
      })

      const items = await this.schemesManager.find(filter)

      if (requestId !== this.requestId) {
        return []
      }

      const visibleItems = this.selectVisibleItems(items)

      this.manager.finishLoading(visibleItems)

      return visibleItems
    } catch (error) {
      if (requestId !== this.requestId) {
        return []
      }

      this.manager.failLoading(getErrorMessage(error))

      return []
    }
  }

  selectVisibleItems(items) {
    if (!Array.isArray(items)) {
      return []
    }

    const itemsById = new Map(items.map((item) => [String(item.id), item]))

    return this.settings.schemeIds
      .map((id) => itemsById.get(String(id)))
      .filter(Boolean)
  }

  dispose() {
    this.requestId += 1
    this.isInitialized = false
  }
}
