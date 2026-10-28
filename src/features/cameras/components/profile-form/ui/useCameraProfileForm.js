import { useEffect, useMemo, useSyncExternalStore } from 'react'
import CameraProfileFormManager from '../model/CameraProfileFormManager'
import CameraProfileFormPresenter from '../presenter/CameraProfileFormPresenter'

export default function useCameraProfileForm({
  camerasManager,
  cameraId,
  equipmentId,
  unitId,
}) {
  const { manager, presenter } = useMemo(() => {
    const manager = new CameraProfileFormManager(cameraId !== null)

    const presenter = new CameraProfileFormPresenter({
      manager,
      camerasManager,
      cameraId,
      equipmentId,
      unitId,
    })

    return { manager, presenter }
  }, [camerasManager, cameraId, equipmentId, unitId])

  const state = useSyncExternalStore(
    (listener) => manager.subscribe(listener),
    () => manager.getState(),
  )

  useEffect(() => {
    presenter.load()

    return () => {
      presenter.cancel()
    }
  }, [presenter])

  return { state, presenter }
}
