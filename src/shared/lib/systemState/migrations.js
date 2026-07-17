import { LEGACY_SYSTEM_STATE_KEYS, SYSTEM_STATE_STORAGE_KEY } from './keys'
import { getSystemState, saveSystemState } from './storage'

function readJsonArray(key) {
  try {
    const value = localStorage.getItem(key)
    const parsedValue = JSON.parse(value || '[]')

    return Array.isArray(parsedValue) ? parsedValue : []
  } catch {
    return []
  }
}

function readBoolean(key, fallback) {
  try {
    const value = localStorage.getItem(key)

    if (value === 'true') return true
    if (value === 'false') return false

    return fallback
  } catch {
    return fallback
  }
}

function readString(key) {
  try {
    return localStorage.getItem(key)
  } catch {
    return null
  }
}

function hasSystemState() {
  try {
    return Boolean(localStorage.getItem(SYSTEM_STATE_STORAGE_KEY))
  } catch {
    return false
  }
}

export function migrateSystemState() {
  const hadSystemState = hasSystemState()
  const currentState = getSystemState()

  const legacyArchiveOpenIds = readJsonArray(
    LEGACY_SYSTEM_STATE_KEYS.archiveOpenIds,
  )
  const legacySchemesOpenIds = readJsonArray(
    LEGACY_SYSTEM_STATE_KEYS.schemesOpenIds,
  )
  const legacyArchiveInfoOpen = readBoolean(
    LEGACY_SYSTEM_STATE_KEYS.archiveInfoOpen,
    currentState.archive.infoOpen,
  )
  const legacyTheme = readString(LEGACY_SYSTEM_STATE_KEYS.theme)

  const nextState = {
    ...currentState,

    archive: {
      ...currentState.archive,
      treeOpenIds:
        hadSystemState && currentState.archive.treeOpenIds.length
          ? currentState.archive.treeOpenIds
          : legacyArchiveOpenIds,
      infoOpen: legacyArchiveInfoOpen,
    },

    schemes: {
      ...currentState.schemes,
      treeOpenIds:
        hadSystemState && currentState.schemes.treeOpenIds.length
          ? currentState.schemes.treeOpenIds
          : legacySchemesOpenIds,
    },

    layout: {
      ...currentState.layout,
      theme: currentState.layout.theme || legacyTheme,
    },
  }

  return saveSystemState(nextState)
}
