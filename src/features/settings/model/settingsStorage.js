import {
  defaultApplicationSettings,
  getSystemState,
  updateSystemState,
} from '../../../shared/lib/systemState'

export const defaultSettings = defaultApplicationSettings

export function getApplicationSettings() {
  return {
    ...getSystemState().settings,
  }
}

export function saveApplicationSettings(settings) {
  const nextState = updateSystemState((state) => ({
    ...state,

    settings: {
      ...state.settings,
      ...settings,
    },
  }))

  return {
    ...nextState.settings,
  }
}
