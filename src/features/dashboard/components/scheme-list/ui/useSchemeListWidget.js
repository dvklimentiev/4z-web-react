import { useEffect, useMemo, useSyncExternalStore } from 'react'
import SchemeListWidgetFactory from '../model/SchemeListWidgetFactory'

export default function useSchemeListWidget({ connector, unitId, settings }) {
  const widget = useMemo(
    () =>
      SchemeListWidgetFactory.create({
        connector,
        unitId,
        settings,
      }),
    [connector, unitId, settings],
  )

  const { manager, presenter } = widget

  const state = useSyncExternalStore(
    (listener) => manager.subscribe(listener),
    () => manager.getState(),
  )

  useEffect(() => {
    presenter.initialize()

    return () => {
      presenter.dispose()
    }
  }, [presenter])

  return {
    state,
    presenter,
  }
}
