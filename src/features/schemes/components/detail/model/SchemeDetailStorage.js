import {
  getSystemState,
  updateSystemState,
} from '../../../../../shared/lib/systemState'

export default class SchemeDetailStorage {
  constructor({
    schemeId,
    getState = getSystemState,
    updateState = updateSystemState,
  }) {
    const id = Number(schemeId)

    if (!Number.isFinite(id) || id <= 0) {
      throw new Error('Scheme detail id is required.')
    }

    this.schemeKey = String(id)
    this.getState = getState
    this.updateState = updateState
  }

  getSettings() {
    const settings =
      this.getState()?.schemes?.viewerBySchemeId?.[this.schemeKey] ?? {}

    const infoWidth = Number(settings.infoWidth)
    const zoom = Number(settings.zoom)

    return {
      isInfoOpen: settings.isInfoOpen !== false,

      zoom: Number.isFinite(zoom) && zoom >= 0.2 && zoom <= 2.2 ? zoom : 1,

      infoWidth:
        Number.isFinite(infoWidth) && infoWidth >= 260 ? infoWidth : 350,
    }
  }

  saveInfoOpen(isInfoOpen) {
    this.updateSettings({
      isInfoOpen: Boolean(isInfoOpen),
    })

    return Boolean(isInfoOpen)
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

  updateSettings(patch) {
    this.updateState((state) => {
      const viewerBySchemeId = state.schemes?.viewerBySchemeId ?? {}

      const currentSettings = viewerBySchemeId[this.schemeKey] ?? {}

      return {
        ...state,

        schemes: {
          ...state.schemes,

          viewerBySchemeId: {
            ...viewerBySchemeId,

            [this.schemeKey]: {
              ...currentSettings,
              ...patch,
            },
          },
        },
      }
    })
  }
}
