import {
  getSystemState,
  updateSystemState,
} from '../../../../../shared/lib/systemState'

export default class SchemesExplorerStorage {
  constructor({
    getState = getSystemState,
    updateState = updateSystemState,
  } = {}) {
    this.getState = getState
    this.updateState = updateState
  }

  getOpenIds() {
    const openIds = this.getState()?.schemes?.treeOpenIds

    return Array.isArray(openIds) ? openIds.map(String) : []
  }

  getSidebarWidth() {
    const width = Number(this.getState()?.schemes?.sidebarWidth)

    return Number.isFinite(width) && width >= 265 ? width : 265
  }

  saveOpenIds(openIds) {
    const normalizedOpenIds = Array.isArray(openIds) ? openIds.map(String) : []

    this.updateState((state) => ({
      ...state,

      schemes: {
        ...state.schemes,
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

      schemes: {
        ...state.schemes,
        sidebarWidth: width,
      },
    }))

    return width
  }
}
