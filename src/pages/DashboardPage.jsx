import { getAuthData } from '../features/auth/model/authStorage'
import { useCallback, useMemo } from 'react'
import { useNavigate } from 'react-router-dom'
import DashboardPresenterFactory from '../app/composition/DashboardPresenterFactory'
import DashboardWidgetComposition from '../app/composition/DashboardWidgetComposition'
import ReactRouterSchemeNavigator from '../app/navigation/ReactRouterSchemeNavigator'
import ReactRouterMalfunctionNavigator from '../app/navigation/ReactRouterMalfunctionNavigator'
import DashboardWidgetSettingsComposition from '../app/composition/DashboardWidgetSettingsComposition'
import { ajwsx } from '../legacy/core/networkLayer/wss'
import {
  getAuthUserId,
  getAuthUnitId,
} from '../features/auth/model/authSelectors'
import { DashboardEditor, useDashboardLayout } from '../features/dashboard'
import './dashboardPage.css'

export default function DashboardPage() {
  const navigate = useNavigate()
  const authData = getAuthData()
  const unitId = getAuthUnitId(authData)
  const userId = getAuthUserId(authData)

  const schemeNavigator = useMemo(
    () => new ReactRouterSchemeNavigator(navigate),
    [navigate],
  )

  const malfunctionNavigator = useMemo(
    () => new ReactRouterMalfunctionNavigator(navigate),
    [navigate],
  )

  const presenterFactory = useMemo(
    () =>
      new DashboardPresenterFactory({
        connector: ajwsx,
        unitId,
        schemeNavigator,
        malfunctionNavigator,
      }),
    [unitId, schemeNavigator, malfunctionNavigator],
  )

  const { layout, replaceLayout, updateWidgetSettings } = useDashboardLayout(
    userId,
    unitId,
  )

  const renderWidget = useCallback(
    (widget) => (
      <DashboardWidgetComposition
        widget={widget}
        presenterFactory={presenterFactory}
        onSettingsChange={(settings) =>
          updateWidgetSettings(widget.id, settings)
        }
      />
    ),
    [presenterFactory, updateWidgetSettings],
  )

  const renderWidgetSettings = useCallback(
    (widget, onChange) => (
      <DashboardWidgetSettingsComposition
        widget={widget}
        presenterFactory={presenterFactory}
        onChange={onChange}
      />
    ),
    [presenterFactory],
  )

  return (
    <section className="dashboard-page">
      <DashboardEditor
        key={`${unitId}:${userId}`}
        layout={layout}
        renderWidgetSettings={renderWidgetSettings}
        onSave={replaceLayout}
        renderWidget={renderWidget}
      />
    </section>
  )
}
