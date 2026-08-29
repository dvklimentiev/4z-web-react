import { useCallback, useMemo } from 'react'
import useDashboardLayout from '../../../model/hooks/useDashboardLayout'
import {
  getSchemeListWidget,
  isSchemeInSchemeListWidget,
  toggleSchemeInSchemeListWidget,
} from '../model/SchemeListWidgetSelection'

export default function useSchemeListWidgetSelection(userId, unitId) {
  const { layout, replaceLayout } = useDashboardLayout(userId, unitId)

  const widget = useMemo(() => getSchemeListWidget(layout), [layout])

  const isSchemeSelected = useCallback(
    (schemeId) => isSchemeInSchemeListWidget(layout, schemeId),
    [layout],
  )

  const toggleScheme = useCallback(
    (schemeId) => {
      const nextLayout = toggleSchemeInSchemeListWidget(layout, schemeId)

      if (!nextLayout) {
        return false
      }

      replaceLayout(nextLayout)

      return true
    },
    [layout, replaceLayout],
  )

  return {
    isAvailable: Boolean(widget),
    isSchemeSelected,
    toggleScheme,
  }
}
