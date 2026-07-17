import DocumentationWidget from '../../documentation/ui/DocumentationWidget'
import SchemeListWidget from '../../scheme-list/ui/SchemeListWidget'

const WIDGET_COMPONENTS = {
  'scheme-list': SchemeListWidget,
  documentation: DocumentationWidget,
}

export default function DashboardWidgetRenderer({ widget, unitId }) {
  const WidgetComponent = WIDGET_COMPONENTS[widget.type]

  if (!WidgetComponent) {
    return null
  }

  return <WidgetComponent unitId={unitId} settings={widget.settings} />
}
