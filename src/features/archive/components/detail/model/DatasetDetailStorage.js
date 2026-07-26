import {
  getSystemState,
  updateSystemState,
} from '../../../../../shared/lib/systemState'

export default class DatasetDetailStorage {
  constructor({
    getState = getSystemState,
    updateState = updateSystemState,
  } = {}) {
    this.getState = getState
    this.updateState = updateState
  }

  getSettings() {
    const settings = this.getState()?.archive ?? {}

    const infoWidth = Number(settings.infoWidth)
    const tableWidth = Number(settings.tableWidth)

    return {
      isInfoOpen: settings.infoOpen !== false,

      infoWidth:
        Number.isFinite(infoWidth) && infoWidth >= 260 ? infoWidth : 350,

      tableWidth:
        Number.isFinite(tableWidth) && tableWidth >= 20 && tableWidth <= 60
          ? tableWidth
          : 30,
    }
  }

  saveInfoOpen(isInfoOpen) {
    const value = Boolean(isInfoOpen)

    this.updateSettings({
      infoOpen: value,
    })

    return value
  }

  saveInfoWidth(infoWidth) {
    const width = Number(infoWidth)

    if (!Number.isFinite(width) || width < 260) {
      return 350
    }

    this.updateSettings({
      infoWidth: width,
    })

    return width
  }

  saveTableWidth(tableWidth) {
    const width = Number(tableWidth)

    if (!Number.isFinite(width) || width < 20 || width > 60) {
      return 30
    }

    this.updateSettings({
      tableWidth: width,
    })

    return width
  }

  updateSettings(patch) {
    this.updateState((state) => ({
      ...state,

      archive: {
        ...state.archive,
        ...patch,
      },
    }))
  }
}
