import { useEffect, useMemo, useSyncExternalStore } from 'react'
import { ajwsx } from '../../../../../legacy/core/networkLayer/wss'
import MalfunctionsManager from '../../../model/manager'
import MalfunctionsRemoteAPI from '../../../model/remoteAPI'
import MalfunctionListManager from '../model/MalfunctionListManager'
import MalfunctionListPresenter from '../presenter/MalfunctionListPresenter'

export default function useMalfunctionList({
  isActive,
  unitId,
  equipmentId,
  filters = {},
  refreshKey = 0,
}) {
  const {
    dateStart = null,
    dateFinish = null,
    level = null,
    state: malfunctionState = null,
  } = filters

  const manager = useMemo(() => new MalfunctionListManager(), [])

  const malfunctionsManager = useMemo(
    () => new MalfunctionsManager(new MalfunctionsRemoteAPI(ajwsx)),
    [],
  )

  const presenter = useMemo(
    () =>
      new MalfunctionListPresenter({
        manager,
        malfunctionsManager,
      }),
    [manager, malfunctionsManager],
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
    const normalizedEquipmentId = Number(equipmentId)

    presenter.load({
      unit:
        Number.isInteger(normalizedUnitId) && normalizedUnitId > 0
          ? normalizedUnitId
          : null,
      part:
        Number.isInteger(normalizedEquipmentId) && normalizedEquipmentId > 0
          ? normalizedEquipmentId
          : null,
      dateStart,
      dateFinish,
      level,
      state: malfunctionState,
      page: 0,
    })

    return () => {
      presenter.cancel()
    }
  }, [
    presenter,
    isActive,
    unitId,
    equipmentId,
    dateStart,
    dateFinish,
    level,
    malfunctionState,
    refreshKey,
  ])

  const items = useMemo(
    () => presenter.createViewModels(state.items),
    [presenter, state.items],
  )

  return {
    items,
    isLoading: state.isLoading,
    error: state.error,
    updatingId: state.updatingId,
    updateError: state.updateError,
    updateState: (id, nextState) => presenter.updateState(id, nextState),
  }
}
