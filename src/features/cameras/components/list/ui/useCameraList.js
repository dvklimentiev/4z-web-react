import { useEffect, useMemo, useSyncExternalStore } from 'react'
import CameraListManager from '../model/CameraListManager'
import CameraListPresenter from '../presenter/CameraListPresenter'

export default function useCameraList({ camerasManager, equipmentId, unitId }) {
  const { manager, presenter } = useMemo(() => {
    const manager = new CameraListManager()

    const presenter = new CameraListPresenter({
      manager,
      camerasManager,
      equipmentId,
      unitId,
    })

    return { manager, presenter }
  }, [camerasManager, equipmentId, unitId])

  const state = useSyncExternalStore(
    (listener) => manager.subscribe(listener),
    () => manager.getState(),
  )

  useEffect(() => {
    presenter.load(0)

    return () => {
      presenter.cancel()
    }
  }, [presenter])

  return {
    ...state,
    refresh: () => presenter.refresh(),
    nextPage: () => presenter.nextPage(),
    previousPage: () => presenter.previousPage(),
    applyFilters: (filters) => presenter.applyFilters(filters),
  }
}
