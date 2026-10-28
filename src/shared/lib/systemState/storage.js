import { SYSTEM_STATE_STORAGE_KEY } from './keys'
import { defaultSystemState } from './schema'

let systemStateSnapshot = null
const systemStateListeners = new Set()

function isPlainObject(value) {
  return Boolean(value) && typeof value === 'object' && !Array.isArray(value)
}

function mergeState(defaultState, savedState) {
  if (!isPlainObject(savedState)) {
    return structuredClone(defaultState)
  }

  return {
    ...defaultState,
    ...savedState,

    settings: {
      ...defaultState.settings,
      ...(isPlainObject(savedState.settings) ? savedState.settings : {}),
    },

    dashboard: {
      ...defaultState.dashboard,
      ...(isPlainObject(savedState.dashboard) ? savedState.dashboard : {}),

      layoutsByUserId: isPlainObject(savedState.dashboard?.layoutsByUserId)
        ? savedState.dashboard.layoutsByUserId
        : defaultState.dashboard.layoutsByUserId,
    },

    archive: {
      ...defaultState.archive,
      ...(isPlainObject(savedState.archive) ? savedState.archive : {}),
    },

    schemes: {
      ...defaultState.schemes,
      ...(isPlainObject(savedState.schemes) ? savedState.schemes : {}),
    },

    equipment: {
      ...defaultState.equipment,
      ...(isPlainObject(savedState.equipment) ? savedState.equipment : {}),
    },

    tables: isPlainObject(savedState.tables)
      ? savedState.tables
      : defaultState.tables,

    layout: {
      ...defaultState.layout,
      ...(isPlainObject(savedState.layout) ? savedState.layout : {}),
    },
  }
}

function readSystemState() {
  try {
    const value = localStorage.getItem(SYSTEM_STATE_STORAGE_KEY)

    if (!value) {
      return mergeState(defaultSystemState, null)
    }

    return mergeState(defaultSystemState, JSON.parse(value))
  } catch {
    return mergeState(defaultSystemState, null)
  }
}

function notifySystemState() {
  systemStateListeners.forEach((listener) => listener())
}

export function getSystemStateSnapshot() {
  if (systemStateSnapshot === null) {
    systemStateSnapshot = readSystemState()
  }

  return systemStateSnapshot
}

export function getSystemState() {
  return getSystemStateSnapshot()
}

export function subscribeSystemState(listener) {
  systemStateListeners.add(listener)

  return () => {
    systemStateListeners.delete(listener)
  }
}

export function saveSystemState(state) {
  const nextState = mergeState(defaultSystemState, state)

  try {
    localStorage.setItem(SYSTEM_STATE_STORAGE_KEY, JSON.stringify(nextState))
  } catch {
    // LocalStorage can be unavailable or full. UI should keep working.
  }

  systemStateSnapshot = nextState
  notifySystemState()

  return nextState
}

export function updateSystemState(updater) {
  const currentState = getSystemStateSnapshot()
  const nextState =
    typeof updater === 'function' ? updater(currentState) : updater

  return saveSystemState(nextState)
}

export function resetSystemState() {
  try {
    localStorage.removeItem(SYSTEM_STATE_STORAGE_KEY)
  } catch {
    // Ignore storage errors.
  }

  const nextState = mergeState(defaultSystemState, null)

  systemStateSnapshot = nextState
  notifySystemState()

  return nextState
}
