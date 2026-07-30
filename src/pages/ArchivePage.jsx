import { getAuthData } from '../features/auth/model/authStorage'
import {
  getAuthUnitId,
  getAuthUserId,
} from '../features/auth/model/authSelectors'
import { ArchiveExplorer } from '../features/archive'

export default function ArchivePage() {
  const authData = getAuthData()

  return (
    <ArchiveExplorer
      unitId={getAuthUnitId(authData)}
      userId={getAuthUserId(authData)}
    />
  )
}
