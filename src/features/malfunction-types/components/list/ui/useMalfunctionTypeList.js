import { useEffect, useMemo, useSyncExternalStore } from 'react'
import { ajwsx } from '../../../../../legacy/core/networkLayer/wss'
import MalfunctionTypesManager from '../../../model/manager'
import MalfunctionTypesRemoteAPI from '../../../model/remoteAPI'
import MalfunctionTypeListManager from '../model/MalfunctionTypeListManager'
import MalfunctionTypeListPresenter from '../presenter/MalfunctionTypeListPresenter'

export default function useMalfunctionTypeList({
  isActive,
  unitId,
  refreshKey = 0,
}) {
  const manager = useMemo(() => new MalfunctionTypeListManager(), [])

  const malfunctionTypesManager = useMemo(
    () => new MalfunctionTypesManager(new MalfunctionTypesRemoteAPI(ajwsx)),
    [],
  )

  const presenter = useMemo(
    () =>
      new MalfunctionTypeListPresenter({
        manager,
        malfunctionTypesManager,
      }),
    [manager, malfunctionTypesManager],
  )

  const state = useSyncExternalStore(
    (listener) => manager.subscribe(listener),
    () => manager.getState(),
  )

  useEffect(() => {
    if (!isActive) {
      presenter.cancel()
      return undefined
    }

    const normalizedUnitId = Number(unitId)

    presenter.load({
      unit:
        Number.isInteger(normalizedUnitId) && normalizedUnitId > 0
          ? normalizedUnitId
          : null,
      page: 0,
    })

    return () => {
      presenter.cancel()
    }
  }, [presenter, isActive, unitId, refreshKey])

  const items = useMemo(
    () => presenter.createViewModels(state.items),
    [presenter, state.items],
  )

  return {
    ...state,
    items,
    remove: (id) => presenter.remove(id),
    clearDeleteError: () => manager.clearDeleteError(),
  }
}
