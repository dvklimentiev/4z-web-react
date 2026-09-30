import { useEffect, useMemo, useSyncExternalStore } from 'react'
import {
  ajwsx,
  wssConnection,
} from '../../../../../legacy/core/networkLayer/wss/index.js'
import { getAuthData } from '../../../../auth/model/authStorage'
import { isConnectionAuthenticated } from '../../../../auth/model/authConnection'
import {
  cameraEmulatorConfig,
  cameraPreviewIceServers,
} from '../../../model/config/cameraPreviewConfig'
import VideoSignalingRemoteAPI from '../../../model/remoteAPI/VideoSignalingRemoteAPI'
import CameraPreviewManager from '../model/CameraPreviewManager'
import CameraPreviewPresenter from '../presenter/CameraPreviewPresenter'

export default function useCameraPreview({ disabled = false }) {
  const { manager, presenter } = useMemo(() => {
    const manager = new CameraPreviewManager()

    const presenter = new CameraPreviewPresenter({
      manager,
      signaling: new VideoSignalingRemoteAPI(ajwsx),
      iceServers: cameraPreviewIceServers,
    })

    return { manager, presenter }
  }, [])

  const state = useSyncExternalStore(
    (listener) => manager.subscribe(listener),
    () => manager.getState(),
  )

  useEffect(() => {
    if (disabled) {
      presenter.stop()
    }

    return () => {
      presenter.stop()
    }
  }, [presenter, disabled])

  function start() {
    if (disabled || !cameraEmulatorConfig.enabled || presenter.call) {
      return
    }

    // Читаем авторизацию в момент нажатия, а не создания компонента.
    const authData = getAuthData()
    const login = authData?.login

    if (
      typeof login !== 'string' ||
      !login.trim() ||
      !isConnectionAuthenticated(wssConnection.socket, 'user', login)
    ) {
      manager.patch({
        status: 'error',
        stream: null,
        errorCode: 'session',
      })
      return
    }

    // Для сигналинга нужен uId пользователя, не equipment.id
    // и не другое поле uid из ответа авторизации.
    const userId = Number(authData?.raw?.uId ?? authData?.user?.uId)

    presenter.start({
      from: { type: 'USER', uid: userId },
      targetUid: cameraEmulatorConfig.nodeUid,
      camera: cameraEmulatorConfig.cameraName,
    })
  }

  return {
    state,
    presenter,
    start,
    stop: () => presenter.stop(),
  }
}
