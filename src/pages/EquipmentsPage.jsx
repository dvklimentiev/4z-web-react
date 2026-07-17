import { getAuthData } from '../features/auth/model/authStorage'
import EquipmentsExplorer from '../features/equipments/components/explorer/ui/EquipmentsExplorer'
import {
  getAuthUnitId,
  getAuthUserId,
} from '../features/auth/model/authSelectors'

export default function EquipmentsPage() {
  const authData = getAuthData()

  return (
    <EquipmentsExplorer
      unitId={getAuthUnitId(authData)}
      userId={getAuthUserId(authData)}
    />
  )
}
