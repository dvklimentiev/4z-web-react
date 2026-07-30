import { useCallback, useEffect, useSyncExternalStore } from 'react'

export default function useSchemeListSettingsEditor(presenter) {
  const subscribe = useCallback(
    (listener) => presenter.subscribe(listener),
    [presenter],
  )

  const getSnapshot = useCallback(() => presenter.getState(), [presenter])

  const state = useSyncExternalStore(subscribe, getSnapshot)

  useEffect(() => {
    presenter.initialize()

    return () => {
      presenter.dispose()
    }
  }, [presenter])

  return {
    state,
    visibleItems: presenter.getVisibleItems(),
  }
}
