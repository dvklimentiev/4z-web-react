import { useMemo } from 'react'
import {
  CalendarWidget,
  DocumentationWidget,
  MalfunctionListWidget,
  SchemeListWidget,
  MaintenanceCalendarWidget,
} from '../../features/dashboard'

function SchemeListWidgetComposition({ presenterFactory, settings }) {
  const presenter = useMemo(
    () => presenterFactory.createSchemeListWidgetPresenter(settings),
    [presenterFactory, settings],
  )

  return <SchemeListWidget presenter={presenter} />
}

function MalfunctionListWidgetComposition({ presenterFactory }) {
  const presenter = useMemo(
    () => presenterFactory.createMalfunctionListWidgetPresenter(),
    [presenterFactory],
  )

  return <MalfunctionListWidget presenter={presenter} />
}

export default function DashboardWidgetComposition({
  widget,
  presenterFactory,
  onSettingsChange,
}) {
  if (!widget) {
    return null
  }

  switch (widget.type) {
    case 'scheme-list':
      return (
        <SchemeListWidgetComposition
          presenterFactory={presenterFactory}
          settings={widget.settings}
        />
      )

    case 'documentation':
      return <DocumentationWidget settings={widget.settings} />

    case 'malfunction-list':
      return (
        <MalfunctionListWidgetComposition presenterFactory={presenterFactory} />
      )

    case 'calendar':
      return (
        <CalendarWidget
          settings={widget.settings}
          onSettingsChange={onSettingsChange}
        />
      )

    case 'maintenance-calendar':
      return <MaintenanceCalendarWidget unitId={presenterFactory.unitId} />

    default:
      return null
  }
}
