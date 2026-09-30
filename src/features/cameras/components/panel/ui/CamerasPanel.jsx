import { useMemo } from 'react'
import { ajwsx } from '../../../../../legacy/core/networkLayer/wss'
import CamerasRemoteAPI from '../../../model/remoteAPI'
import CamerasManager from '../../../model/manager'
import CameraList from '../../list/ui/CameraList'
import './camerasPanel.css'

export default function CamerasPanel({ equipmentId, equipmentUid, unitId }) {
  const camerasManager = useMemo(() => {
    const remoteAPI = new CamerasRemoteAPI(ajwsx)
    return new CamerasManager(remoteAPI)
  }, [])

  return (
    <section className="cameras-panel">
      <CameraList
        camerasManager={camerasManager}
        equipmentId={equipmentId}
        equipmentUid={equipmentUid}
        unitId={unitId}
      />
    </section>
  )
}
