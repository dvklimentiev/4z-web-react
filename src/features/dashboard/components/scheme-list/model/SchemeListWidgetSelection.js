import DashboardLayout from '../../../model/data/DashboardLayout'
import DashboardLayoutEditorModel from '../../editor/model/DashboardLayoutEditorModel'
import SchemeListSettings from './data/SchemeListSettings'

export function getSchemeListWidget(layout) {
  if (!(layout instanceof DashboardLayout)) {
    throw new Error('Layout must be a DashboardLayout.')
  }

  return layout.widgets.find((widget) => widget.type === 'scheme-list') ?? null
}

export function isSchemeInSchemeListWidget(layout, schemeId) {
  const widget = getSchemeListWidget(layout)

  if (!widget) {
    return false
  }

  const settings = new SchemeListSettings(widget.settings)

  return settings.hasScheme(schemeId)
}

export function toggleSchemeInSchemeListWidget(layout, schemeId) {
  const widget = getSchemeListWidget(layout)

  if (!widget) {
    return null
  }

  const id = Number(schemeId)

  if (!Number.isFinite(id) || id <= 0) {
    throw new Error('Invalid scheme id.')
  }

  const settings = new SchemeListSettings(widget.settings)

  const schemeIds = settings.hasScheme(id)
    ? settings.schemeIds.filter((itemId) => itemId !== id)
    : [...settings.schemeIds, id]

  const editor = new DashboardLayoutEditorModel(layout)

  editor.updateWidgetSettings(widget.id, {
    schemeIds,
  })

  return editor.getLayout()
}
