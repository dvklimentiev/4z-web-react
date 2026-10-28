import CamerasFilter from '../../../model/filter/CamerasFilter'

export default class CameraListPresenter {
  constructor({ manager, camerasManager, equipmentId, unitId }) {
    if (!manager || typeof manager.getState !== 'function') {
      throw new Error('Invalid camera list manager.')
    }

    if (!camerasManager || typeof camerasManager.find !== 'function') {
      throw new Error('Invalid cameras manager.')
    }

    this.manager = manager
    this.camerasManager = camerasManager
    this.equipmentId = equipmentId
    this.unitId = unitId

    this.requestId = 0
  }

  load(page = 0) {
    const requestId = ++this.requestId

    try {
      const equipment = Number(this.equipmentId)
      const unit = Number(this.unitId)

      if (
        !Number.isInteger(equipment) ||
        equipment <= 0 ||
        !Number.isInteger(unit) ||
        unit <= 0
      ) {
        const error = new Error('Invalid camera list context.')
        error.code = 'context'
        throw error
      }

      const state = this.manager.getState()

      const filter = new CamerasFilter({
        equipment,
        unit,
        page,
        search: state.search,
        enabled: state.enabled,
      })

      this.manager.startLoading()

      this.camerasManager.find(filter, (error, cameras) => {
        if (requestId !== this.requestId) {
          return
        }

        if (error) {
          this.manager.failLoading(error)
          return
        }

        this.manager.finishLoading(cameras, filter.page)
      })
    } catch (error) {
      if (requestId === this.requestId) {
        this.manager.failLoading(error)
      }
    }
  }

  applyFilters(data) {
    if (this.manager.getState().isLoading) {
      return
    }

    const filter = new CamerasFilter({
      search: data.search,
      enabled: data.enabled,
    })

    this.manager.setFilters({
      search: filter.search,
      enabled: filter.enabled,
    })

    this.load(0)
  }

  refresh() {
    const state = this.manager.getState()

    if (state.isLoading) {
      return
    }

    this.load(state.page)
  }

  nextPage() {
    const state = this.manager.getState()

    if (state.isLoading || state.error || state.items.length === 0) {
      return
    }

    this.load(state.page + 1)
  }

  previousPage() {
    const state = this.manager.getState()

    if (state.isLoading || state.page === 0) {
      return
    }

    this.load(state.page - 1)
  }

  cancel() {
    this.requestId += 1
  }
}
