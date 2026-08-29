import { useCallback, useEffect, useMemo, useSyncExternalStore } from 'react'
import AboutFactory from '../AboutFactory'

export default function useAbout({ connector, unitId }) {
  const about = useMemo(
    () =>
      AboutFactory.create({
        connector,
        unitId,
      }),
    [connector, unitId],
  )

  const { stateManager, presenter } = about

  const subscribe = useCallback(
    (listener) => stateManager.subscribe(listener),
    [stateManager],
  )

  const getSnapshot = useCallback(() => stateManager.getState(), [stateManager])

  const state = useSyncExternalStore(subscribe, getSnapshot)

  useEffect(() => {
    presenter.initialize()
  }, [presenter])

  return {
    state,
    presenter,
  }
}
