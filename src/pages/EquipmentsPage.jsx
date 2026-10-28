import { useSearchParams } from 'react-router-dom'
import { getAuthData } from '../features/auth/model/authStorage'
import EquipmentsExplorer from '../features/equipments/components/explorer/ui/EquipmentsExplorer'
import {
  getAuthUnitId,
  getAuthUnitName,
  getAuthUserId,
} from '../features/auth/model/authSelectors'
import { isAdminUser } from '../shared/lib/access'

function positiveIntegerOrNull(value) {
  const number = Number(value)

  return Number.isInteger(number) && number > 0 ? number : null
}

export default function EquipmentsPage() {
  const authData = getAuthData()
  const [searchParams] = useSearchParams()

  const initialPartId = positiveIntegerOrNull(searchParams.get('part'))
  const initialMalfunctionId = positiveIntegerOrNull(
    searchParams.get('malfunction'),
  )

  return (
    <EquipmentsExplorer
      unitId={getAuthUnitId(authData)}
      unitName={getAuthUnitName(authData)}
      userId={getAuthUserId(authData)}
      isAdmin={isAdminUser(authData?.user)}
      initialPartId={initialPartId}
      initialMalfunctionId={initialMalfunctionId}
    />
  )
}
