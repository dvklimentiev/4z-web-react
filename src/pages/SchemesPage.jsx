import { useParams } from 'react-router-dom'
import { getAuthData } from '../features/auth/model/authStorage'
import {
  getAuthUnitId,
  getAuthUserId,
} from '../features/auth/model/authSelectors'
import { SchemesExplorer } from '../features/schemes'
import { useSchemeListWidgetSelection } from '../features/dashboard'

export default function SchemesPage() {
  const { schemeId } = useParams()
  const authData = getAuthData()
  const unitId = getAuthUnitId(authData)
  const userId = getAuthUserId(authData)

  const schemeWidget = useSchemeListWidgetSelection(userId, unitId)

  return (
    <SchemesExplorer
      key={schemeId ?? 'schemes'}
      unitId={unitId}
      userId={userId}
      initialSchemeId={schemeId ?? null}
      schemeWidget={schemeWidget}
    />
  )
}
