import { getAuthData } from '../features/auth/model/authStorage'
import {
  getAuthUserId,
  getAuthUnitId,
} from '../features/auth/model/authSelectors'
import { DashboardEditor, useDashboardLayout } from '../features/dashboard'
import './dashboardPage.css'

export default function DashboardPage() {
  const authData = getAuthData()
  const unitId = getAuthUnitId(authData)
  const userId = getAuthUserId(authData)

  const { layout, replaceLayout } = useDashboardLayout(userId, unitId)

  return (
    <section className="dashboard-page">
      <DashboardEditor
        key={`${unitId}:${userId}`}
        layout={layout}
        unitId={unitId}
        onSave={replaceLayout}
      />
    </section>
  )
}
