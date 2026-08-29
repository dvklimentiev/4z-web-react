import { useEffect, useMemo, useSyncExternalStore } from 'react'
import { ajwsx } from '../../../../../legacy/core/networkLayer/wss'
import MalfunctionTypesManager from '../../../../malfunction-types/model/manager'
import MalfunctionTypesRemoteAPI from '../../../../malfunction-types/model/remoteAPI'
import MalfunctionsManager from '../../../model/manager'
import MalfunctionsRemoteAPI from '../../../model/remoteAPI'
import MalfunctionCreateFormManager from '../model/MalfunctionCreateFormManager'
import MalfunctionCreateFormPresenter from '../presenter/MalfunctionCreateFormPresenter'

export default function useMalfunctionCreateForm({
  isActive,
  unitId,
  equipmentId,
}) {
  const manager = useMemo(() => new MalfunctionCreateFormManager(), [])

  const malfunctionTypesManager = useMemo(
    () => new MalfunctionTypesManager(new MalfunctionTypesRemoteAPI(ajwsx)),
    [],
  )

  const malfunctionsManager = useMemo(
    () => new MalfunctionsManager(new MalfunctionsRemoteAPI(ajwsx)),
    [],
  )

  const presenter = useMemo(
    () =>
      new MalfunctionCreateFormPresenter({
        manager,
        malfunctionTypesManager,
        malfunctionsManager,
      }),
    [manager, malfunctionTypesManager, malfunctionsManager],
  )

  const state = useSyncExternalStore(
    (listener) => manager.subscribe(listener),
    () => manager.getState(),
  )

  useEffect(() => {
    if (!isActive) {
      presenter.cancelTypesLoading()
      return undefined
    }

    const normalizedUnitId = Number(unitId)

    presenter.loadTypes({
      unit:
        Number.isInteger(normalizedUnitId) && normalizedUnitId > 0
          ? normalizedUnitId
          : null,
      page: 0,
    })

    return () => {
      presenter.cancelTypesLoading()
    }
  }, [presenter, isActive, unitId])

  const typeOptions = useMemo(
    () => presenter.createTypeOptions(state.types),
    [presenter, state.types],
  )

  return {
    ...state,
    typeOptions,
    changeField: (name, value) => presenter.changeField(name, value),
    submit: () =>
      presenter.submit({
        unitId,
        equipmentId,
      }),
  }
}
