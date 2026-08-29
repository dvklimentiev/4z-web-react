import { useEffect, useMemo, useSyncExternalStore } from 'react'
import { ajwsx } from '../../../../../legacy/core/networkLayer/wss'
import MalfunctionTypesManager from '../../../model/manager'
import MalfunctionTypesRemoteAPI from '../../../model/remoteAPI'
import MalfunctionTypeCreateFormManager from '../model/MalfunctionTypeCreateFormManager'
import MalfunctionTypeCreateFormPresenter from '../presenter/MalfunctionTypeCreateFormPresenter'

export default function useMalfunctionTypeCreateForm({
  unitId,
  typeId = null,
}) {
  const manager = useMemo(() => new MalfunctionTypeCreateFormManager(), [])

  const malfunctionTypesManager = useMemo(
    () => new MalfunctionTypesManager(new MalfunctionTypesRemoteAPI(ajwsx)),
    [],
  )

  const presenter = useMemo(
    () =>
      new MalfunctionTypeCreateFormPresenter({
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
    if (typeId === null) {
      return undefined
    }

    presenter.load(typeId)

    return () => {
      presenter.cancelLoading()
    }
  }, [presenter, typeId])

  return {
    ...state,
    changeField: (name, value) => presenter.changeField(name, value),
    submit: () =>
      presenter.submit({
        unitId,
        typeId,
      }),
  }
}
