import { useEffect, useState } from 'react'
import {
  DocumentationWidgetSettings,
  SchemeListWidgetSettings,
} from '../../features/dashboard'

function SchemeListSettingsComposition({ widget, presenterFactory, onChange }) {
  const [presenter] = useState(() =>
    presenterFactory.createSchemeListSettingsEditorPresenter({
      settings: widget.settings,
      onChange,
    }),
  )

  useEffect(() => {
    presenter.setOnChange(onChange)
  }, [presenter, onChange])

  return <SchemeListWidgetSettings presenter={presenter} />
}

export default function DashboardWidgetSettingsComposition({
  widget,
  presenterFactory,
  onChange,
}) {
  if (!widget) {
    return null
  }

  switch (widget.type) {
    case 'scheme-list':
      return (
        <SchemeListSettingsComposition
          key={String(widget.id)}
          widget={widget}
          presenterFactory={presenterFactory}
          onChange={onChange}
        />
      )

    case 'documentation':
      return (
        <DocumentationWidgetSettings
          settings={widget.settings}
          onChange={onChange}
        />
      )

    default:
      return null
  }
}
