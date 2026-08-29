import { isMalfunctionState } from '../../../model/data/MalfunctionState'

export default class MalfunctionDetailPresenter {
  constructor({ manager, malfunctionsManager, malfunctionTypesManager }) {
    if (!manager || !malfunctionsManager || !malfunctionTypesManager) {
      throw new Error('Malfunction detail dependencies are required.')
    }

    this.manager = manager
    this.malfunctionsManager = malfunctionsManager
    this.malfunctionTypesManager = malfunctionTypesManager
    this.requestId = 0
  }

  async load(id) {
    const requestId = ++this.requestId
    const malfunctionId = Number(id)

    this.manager.startLoading()

    if (!Number.isInteger(malfunctionId) || malfunctionId <= 0) {
      this.manager.setError(null, 'invalidId')
      this.manager.finishLoading()
      return
    }

    try {
      const item = await this.malfunctionsManager.get(malfunctionId)

      if (requestId !== this.requestId) {
        return
      }

      let malfunctionType = null

      if (item.type !== null) {
        try {
          malfunctionType = await this.malfunctionTypesManager.get(item.type)
        } catch {
          // Не мешаем открыть неисправность, если тип был удалён
          // или временно недоступен.
        }
      }

      if (requestId === this.requestId) {
        this.manager.setItem(item, malfunctionType)
      }
    } catch (error) {
      if (requestId === this.requestId) {
        this.manager.setError(error, 'detailLoad')
      }
    } finally {
      if (requestId === this.requestId) {
        this.manager.finishLoading()
      }
    }
  }

  async updateState(nextState) {
    const item = this.manager.getState().item
    const malfunctionId = Number(item?.id)

    if (!Number.isInteger(malfunctionId) || malfunctionId <= 0) {
      this.manager.setStateUpdateError(null, 'invalidId')
      return false
    }

    if (!isMalfunctionState(nextState)) {
      this.manager.setStateUpdateError(null, 'stateInvalid')
      return false
    }

    if (item.state === nextState) {
      return true
    }

    this.manager.startStateUpdating()

    try {
      await this.malfunctionsManager.update({
        id: malfunctionId,
        attr: {
          state: nextState,
        },
      })

      this.manager.setItemState(nextState)

      return true
    } catch (error) {
      this.manager.setStateUpdateError(error, 'stateUpdate')

      return false
    } finally {
      this.manager.finishStateUpdating()
    }
  }

  cancel() {
    this.requestId += 1
  }
}
