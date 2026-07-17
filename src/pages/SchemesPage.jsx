import { useParams } from 'react-router-dom'
import { getAuthData } from '../features/auth/model/authStorage'
import {
  getAuthUnitId,
  getAuthUserId,
} from '../features/auth/model/authSelectors'
import { SchemesExplorer } from '../features/schemes'

export default function SchemesPage() {
  const { schemeId } = useParams()
  const authData = getAuthData()

  return (
    <SchemesExplorer
      key={schemeId ?? 'schemes'}
      unitId={getAuthUnitId(authData)}
      userId={getAuthUserId(authData)}
      initialSchemeId={schemeId ?? null}
    />
  )
}
