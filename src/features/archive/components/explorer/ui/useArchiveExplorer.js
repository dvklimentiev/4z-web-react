import { useEffect, useMemo, useSyncExternalStore } from 'react'
import ArchiveExplorerFactory from '../model/ArchiveExplorerFactory'

export default function useArchiveExplorer({
  connector,
  unitId,
  userId,
  confirmRemove = null,
}) {
  const explorer = useMemo(
    () =>
      ArchiveExplorerFactory.create({
        connector,
        unitId,
        userId,
        confirmRemove,
      }),
    [connector, unitId, userId, confirmRemove],
  )

  const { manager, presenter, archiveManager } = explorer

  const state = useSyncExternalStore(
    (listener) => manager.subscribe(listener),
    () => manager.getState(),
  )

  useEffect(() => {
    presenter.initialize()
  }, [presenter])

  return {
    state,
    presenter,
    archiveManager,
  }
}
