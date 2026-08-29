import { useSyncExternalStore } from 'react'
import {
  getSystemStateSnapshot,
  subscribeSystemState,
} from '../../../shared/lib/systemState'

function getApplicationSettingsSnapshot() {
  return getSystemStateSnapshot().settings
}

export function useApplicationSettings() {
  return useSyncExternalStore(
    subscribeSystemState,
    getApplicationSettingsSnapshot,
    getApplicationSettingsSnapshot,
  )
}
