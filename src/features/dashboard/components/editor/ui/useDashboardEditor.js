import { useMemo, useSyncExternalStore } from 'react'
import DashboardEditorFactory from '../model/DashboardEditorFactory'

export default function useDashboardEditor({ layout, onSave, createWidgetId }) {
  const editor = useMemo(
    () =>
      DashboardEditorFactory.create({
        onSave,
        createWidgetId,
      }),
    [onSave, createWidgetId],
  )

  const { manager, presenter } = editor

  const state = useSyncExternalStore(
    (listener) => manager.subscribe(listener),
    () => manager.getState(),
  )

  const visibleLayout =
    state.isEditing && state.draftLayout ? state.draftLayout : layout

  const selectedWidget = useMemo(() => {
    if (!state.draftLayout || state.selectedWidgetId === null) {
      return null
    }

    return (
      state.draftLayout.widgets.find(
        (widget) => String(widget.id) === String(state.selectedWidgetId),
      ) ?? null
    )
  }, [state.draftLayout, state.selectedWidgetId])

  return {
    state,
    presenter,
    visibleLayout,
    selectedWidget,
  }
}
