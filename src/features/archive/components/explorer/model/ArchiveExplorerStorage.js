import {
  getSystemState,
  updateSystemState,
} from '../../../../../shared/lib/systemState'

export default class ArchiveExplorerStorage {
  constructor({
    getState = getSystemState,
    updateState = updateSystemState,
  } = {}) {
    this.getState = getState
    this.updateState = updateState
  }

  getOpenIds() {
    const openIds = this.getState()?.archive?.treeOpenIds

    return Array.isArray(openIds) ? openIds.map(String) : []
  }

  getSelectedDatasetId() {
    const id = Number(this.getState()?.archive?.selectedDatasetId)

    return Number.isFinite(id) && id > 0 ? id : null
  }

  getSidebarWidth() {
    const width = Number(this.getState()?.archive?.sidebarWidth)

    return Number.isFinite(width) && width >= 265 ? width : 265
  }

  saveOpenIds(openIds) {
    const normalizedOpenIds = Array.isArray(openIds) ? openIds.map(String) : []

    this.updateState((state) => ({
      ...state,

      archive: {
        ...state.archive,
        treeOpenIds: normalizedOpenIds,
      },
    }))

    return normalizedOpenIds
  }

  saveSelectedDatasetId(datasetId) {
    const id = Number(datasetId)

    const normalizedId = Number.isFinite(id) && id > 0 ? id : null

    this.updateState((state) => ({
      ...state,

      archive: {
        ...state.archive,
        selectedDatasetId: normalizedId,
      },
    }))

    return normalizedId
  }

  saveSidebarWidth(sidebarWidth) {
    const width = Number(sidebarWidth)

    const normalizedWidth = Number.isFinite(width) && width >= 265 ? width : 265

    this.updateState((state) => ({
      ...state,

      archive: {
        ...state.archive,
        sidebarWidth: normalizedWidth,
      },
    }))

    return normalizedWidth
  }
}
