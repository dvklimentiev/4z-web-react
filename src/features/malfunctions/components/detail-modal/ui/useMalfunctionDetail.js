import { useEffect, useMemo, useSyncExternalStore } from 'react'
import { ajwsx } from '../../../../../legacy/core/networkLayer/wss'
import MalfunctionsManager from '../../../model/manager'
import MalfunctionsRemoteAPI from '../../../model/remoteAPI'
import MalfunctionDetailManager from '../model/MalfunctionDetailManager'
import MalfunctionDetailPresenter from '../presenter/MalfunctionDetailPresenter'
import MalfunctionTypesManager from '../../../../malfunction-types/model/manager'
import MalfunctionTypesRemoteAPI from '../../../../malfunction-types/model/remoteAPI'

export default function useMalfunctionDetail({ isOpen, malfunctionId }) {
  const manager = useMemo(() => new MalfunctionDetailManager(), [])

  const malfunctionsManager = useMemo(
    () => new MalfunctionsManager(new MalfunctionsRemoteAPI(ajwsx)),
    [],
  )

  const malfunctionTypesManager = useMemo(
    () => new MalfunctionTypesManager(new MalfunctionTypesRemoteAPI(ajwsx)),
    [],
  )

  const presenter = useMemo(
    () =>
      new MalfunctionDetailPresenter({
        manager,
        malfunctionsManager,
        malfunctionTypesManager,
      }),
    [manager, malfunctionsManager, malfunctionTypesManager],
  )

  const state = useSyncExternalStore(
    (listener) => manager.subscribe(listener),
    () => manager.getState(),
  )

  useEffect(() => {
    if (!isOpen || malfunctionId === null) {
      presenter.cancel()
      manager.reset()

      return undefined
    }

    presenter.load(malfunctionId)

    return () => {
      presenter.cancel()
    }
  }, [manager, presenter, isOpen, malfunctionId])

  return {
    ...state,
    updateState: (nextState) => presenter.updateState(nextState),
  }
}
