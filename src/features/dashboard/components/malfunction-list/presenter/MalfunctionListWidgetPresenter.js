import { MalfunctionFilter } from '../../../../malfunctions'

function getDateTime(item) {
  const date = item?.date instanceof Date ? item.date : new Date(item?.date)

  return Number.isNaN(date.getTime()) ? 0 : date.getTime()
}

export default class MalfunctionListWidgetPresenter {
  constructor({ manager, malfunctionsManager, malfunctionNavigator, unitId }) {
    if (
      !manager ||
      typeof manager.subscribe !== 'function' ||
      typeof manager.getState !== 'function' ||
      typeof manager.startLoading !== 'function' ||
      typeof manager.finishLoading !== 'function' ||
      typeof manager.failLoading !== 'function'
    ) {
      throw new Error('Invalid malfunction list widget manager.')
    }

    if (
      !malfunctionsManager ||
      typeof malfunctionsManager.find !== 'function'
    ) {
      throw new Error('Invalid malfunctions manager.')
    }

    if (
      !malfunctionNavigator ||
      typeof malfunctionNavigator.openMalfunction !== 'function'
    ) {
      throw new Error('Invalid malfunction navigator.')
    }

    this.manager = manager
    this.malfunctionsManager = malfunctionsManager
    this.malfunctionNavigator = malfunctionNavigator
    this.unitId = unitId

    this.isInitialized = false
    this.requestId = 0
  }

  subscribe(listener) {
    return this.manager.subscribe(listener)
  }

  getState() {
    return this.manager.getState()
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

      if (!Number.isInteger(unitId) || unitId <= 0) {
        this.manager.failLoading(null, 'unitRequired')
        return []
      }

      const filter = new MalfunctionFilter({
        unit: unitId,
        page: 0,
      })

      const items = await this.malfunctionsManager.find(filter)

      if (requestId !== this.requestId) {
        return []
      }

      const visibleItems = items
        .filter(
          (item) =>
            Number.isInteger(item.id) &&
            item.id > 0 &&
            Number.isInteger(item.part) &&
            item.part > 0,
        )
        .sort((first, second) => {
          const dateDifference = getDateTime(second) - getDateTime(first)

          return dateDifference || second.id - first.id
        })

      this.manager.finishLoading(visibleItems)

      return visibleItems
    } catch (error) {
      if (requestId !== this.requestId) {
        return []
      }

      this.manager.failLoading(error, 'load')

      return []
    }
  }

  openMalfunction(item) {
    return this.malfunctionNavigator.openMalfunction({
      partId: item?.part,
      malfunctionId: item?.id,
    })
  }

  dispose() {
    this.requestId += 1
    this.isInitialized = false
  }
}
