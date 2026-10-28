import {
  getSystemState,
  updateSystemState,
} from '../../../../../shared/lib/systemState'

export default class EquipmentsExplorerStorage {
  constructor({
    getState = getSystemState,
    updateState = updateSystemState,
  } = {}) {
    this.getState = getState
    this.updateState = updateState
  }

  getOpenIds() {
    const openIds = this.getState()?.equipment?.treeOpenIds

    return Array.isArray(openIds) ? openIds.map(String) : []
  }

  getSidebarWidth() {
    const width = Number(this.getState()?.equipment?.sidebarWidth)

    return Number.isFinite(width) && width >= 265 ? width : 265
  }

  saveOpenIds(openIds) {
    const normalizedOpenIds = Array.isArray(openIds) ? openIds.map(String) : []

    this.updateState((state) => ({
      ...state,

      equipment: {
        ...state.equipment,
        treeOpenIds: normalizedOpenIds,
      },
    }))

    return normalizedOpenIds
  }

  saveSidebarWidth(sidebarWidth) {
    const width = Number(sidebarWidth)

    if (!Number.isFinite(width) || width < 265) {
      return 265
    }

    this.updateState((state) => ({
      ...state,

      equipment: {
        ...state.equipment,
        sidebarWidth: width,
      },
    }))

    return width
  }
}
