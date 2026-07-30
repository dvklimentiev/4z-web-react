import { useEffect, useMemo, useSyncExternalStore } from 'react'
import SchemesExplorerFactory from '../model/SchemesExplorerFactory'

export default function useSchemesExplorer({
  connector,
  unitId,
  userId,
  initialSchemeId,
}) {
  const explorer = useMemo(
    () =>
      SchemesExplorerFactory.create({
        connector,
        unitId,
        userId,
      }),
    [connector, unitId, userId],
  )

  const { manager, presenter, schemesManager } = explorer

  const state = useSyncExternalStore(
    (listener) => manager.subscribe(listener),
    () => manager.getState(),
  )

  useEffect(() => {
    presenter.initialize(initialSchemeId)
  }, [presenter, initialSchemeId])

  return {
    presenter,
    schemesManager,
    state,
  }
}
