import { useCallback, useMemo, useSyncExternalStore } from 'react'
import {
  getSystemStateSnapshot,
  subscribeSystemState,
} from '../../../../shared/lib/systemState'
import {
  resetDashboardLayout,
  restoreDashboardLayout,
  saveDashboardLayout,
} from '../storage/dashboardLayoutStorage'

export default function useDashboardLayout(userId, unitId) {
  const systemState = useSyncExternalStore(
    subscribeSystemState,
    getSystemStateSnapshot,
  )

  const savedLayout = systemState.dashboard.layoutsByUserId[String(userId)]

  const layout = useMemo(
    () => restoreDashboardLayout(savedLayout, unitId),
    [savedLayout, unitId],
  )

  const replaceLayout = useCallback(
    (nextLayout) => {
      return saveDashboardLayout(nextLayout, userId)
    },
    [userId],
  )

  const resetLayout = useCallback(() => {
    return resetDashboardLayout(userId, unitId)
  }, [userId, unitId])

  return {
    layout,
    replaceLayout,
    resetLayout,
  }
}
