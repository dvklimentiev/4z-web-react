import MalfunctionFilter from '../../../model/filter/MalfunctionFilter'
import { isMalfunctionState } from '../../../model/data/MalfunctionState'

export default class MalfunctionListPresenter {
  constructor({ manager, malfunctionsManager }) {
    if (!manager || !malfunctionsManager) {
      throw new Error('Malfunction list dependencies are required.')
    }

    this.manager = manager
    this.malfunctionsManager = malfunctionsManager
    this.requestId = 0
  }

  async load(filterData = {}) {
    const requestId = ++this.requestId

    this.manager.startLoading()

    try {
      const filter = new MalfunctionFilter({
        ...filterData,
        page: filterData.page ?? 0,
      })

      const items = await this.malfunctionsManager.find(filter)

      if (requestId === this.requestId) {
        this.manager.setItems(items)
      }
    } catch (error) {
      if (requestId === this.requestId) {
        this.manager.setError(error, 'listLoad')
      }
    } finally {
      if (requestId === this.requestId) {
        this.manager.finishLoading()
      }
    }
  }

  async updateState(id, nextState) {
    const malfunctionId = Number(id)

    if (!Number.isInteger(malfunctionId) || malfunctionId <= 0) {
      this.manager.setUpdateError(null, 'invalidId')
      return false
    }

    if (!isMalfunctionState(nextState)) {
      this.manager.setUpdateError(null, 'stateInvalid')
      return false
    }

    const currentItem = this.manager
      .getState()
      .items.find((item) => Number(item.id) === malfunctionId)

    if (currentItem?.state === nextState) {
      return true
    }

    this.manager.startUpdating(malfunctionId)

    try {
      await this.malfunctionsManager.update({
        id: malfunctionId,
        attr: {
          state: nextState,
        },
      })

      this.manager.setItemState(malfunctionId, nextState)

      return true
    } catch (error) {
      this.manager.setUpdateError(error, 'stateUpdate')

      return false
    } finally {
      this.manager.finishUpdating()
    }
  }

  cancel() {
    this.requestId += 1
  }

  createViewModels(items) {
    return items.map((item, index) => ({
      key: item.id ?? `malfunction-${index}`,
      id: item.id,
      name: item.name,
      description: item.description,
      level: item.level,
      state: item.state,
      date: item.date,
      typeId: item.type,
      parentId: item.parent,
      componentId: item.component,
      partId: item.part,
      sourceId: item.source,
      message: item.message,
    }))
  }
}
