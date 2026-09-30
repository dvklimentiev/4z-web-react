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
import DashboardLayout from '../data/DashboardLayout'
import DashboardWidgetConfig from '../data/DashboardWidgetConfig'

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

  const updateWidgetSettings = useCallback(
    (widgetId, settings) => {
      const nextWidgets = layout.widgets.map((widget) => {
        if (String(widget.id) !== String(widgetId)) {
          return widget
        }

        return new DashboardWidgetConfig({
          id: widget.id,
          type: widget.type,
          position: widget.position,
          size: widget.size,
          settings: {
            ...widget.settings,
            ...settings,
          },
        })
      })

      const nextLayout = new DashboardLayout({
        id: layout.id,
        unitId: layout.unitId,
        widgets: nextWidgets,
      })

      return saveDashboardLayout(nextLayout, userId)
    },
    [layout, userId],
  )

  const resetLayout = useCallback(() => {
    return resetDashboardLayout(userId, unitId)
  }, [userId, unitId])

  return {
    layout,
    replaceLayout,
    updateWidgetSettings,
    resetLayout,
  }
}
