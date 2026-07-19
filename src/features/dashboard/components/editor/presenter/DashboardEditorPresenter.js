import DashboardLayoutJSONDecoder from '../../../model/coder/DashboardLayoutJSONDecoder'
import DashboardLayoutJSONEncoder from '../../../model/coder/DashboardLayoutJSONEncoder'
import DashboardLayout from '../../../model/data/DashboardLayout'
import DashboardLayoutEditorModel from '../model/DashboardLayoutEditorModel'
import DashboardWidgetCatalog from '../model/DashboardWidgetCatalog'
import { createWidgetPlacements } from '../../grid/model/dashboardGridLayoutAdapter'

function cloneLayout(layout) {
  const encoded = DashboardLayoutJSONEncoder.default(layout)

  return DashboardLayoutJSONDecoder.parse(encoded)
}

let fallbackWidgetId = 0

function createDefaultWidgetId() {
  if (globalThis.crypto?.randomUUID) {
    return globalThis.crypto.randomUUID()
  }

  fallbackWidgetId += 1

  return `dashboard-widget-${Date.now()}-${fallbackWidgetId}`
}

export default class DashboardEditorPresenter {
  constructor({ manager, onSave, createWidgetId = createDefaultWidgetId }) {
    if (
      !manager ||
      typeof manager.startEditing !== 'function' ||
      typeof manager.finishEditing !== 'function' ||
      typeof manager.setDraftLayout !== 'function'
    ) {
      throw new Error('Invalid dashboard editor manager.')
    }

    if (typeof onSave !== 'function') {
      throw new Error('Dashboard editor onSave must be a function.')
    }

    if (typeof createWidgetId !== 'function') {
      throw new Error('Dashboard editor createWidgetId must be a function.')
    }

    this.manager = manager
    this.onSave = onSave
    this.createWidgetId = createWidgetId
  }

  startEditing(layout) {
    if (!(layout instanceof DashboardLayout)) {
      throw new Error('Layout must be a DashboardLayout.')
    }

    const draftLayout = cloneLayout(layout)

    this.manager.startEditing(draftLayout)

    return draftLayout
  }

  cancelEditing() {
    this.manager.finishEditing()
  }

  saveEditing() {
    const { draftLayout } = this.manager.getState()

    if (!(draftLayout instanceof DashboardLayout)) {
      return null
    }

    const layoutToSave = cloneLayout(draftLayout)
    const result = this.onSave(layoutToSave)

    this.manager.finishEditing()

    return result
  }

  selectWidget(widgetId) {
    const { draftLayout } = this.manager.getState()

    if (!(draftLayout instanceof DashboardLayout)) {
      return null
    }

    const widget = draftLayout.widgets.find(
      (item) => String(item.id) === String(widgetId),
    )

    if (!widget) {
      this.manager.clearWidgetSelection()
      return null
    }

    this.manager.selectWidget(widget.id)

    return widget
  }

  clearWidgetSelection() {
    this.manager.clearWidgetSelection()
  }

  openWidgetPicker() {
    const { isEditing } = this.manager.getState()

    if (!isEditing) {
      return
    }

    this.manager.openWidgetPicker()
  }

  closeWidgetPicker() {
    this.manager.closeWidgetPicker()
  }

  createLayoutEditor() {
    const { draftLayout } = this.manager.getState()

    if (!(draftLayout instanceof DashboardLayout)) {
      return null
    }

    return new DashboardLayoutEditorModel(draftLayout)
  }

  addWidgetByType(type) {
    const widgetData = DashboardWidgetCatalog.createWidgetData(type)

    return this.addWidget(widgetData)
  }

  addWidget({ type, size = '1x1', settings = {} }) {
    const editor = this.createLayoutEditor()

    if (!editor) {
      return null
    }

    const widget = editor.addWidget({
      id: this.createWidgetId(),
      type,
      size,
      settings,
    })

    this.manager.setDraftLayout(editor.getLayout())
    this.manager.selectWidget(widget.id)
    this.manager.closeWidgetPicker()

    return widget
  }

  applyGridLayout(gridLayout) {
    const editor = this.createLayoutEditor()

    if (!editor) {
      return null
    }

    const placements = createWidgetPlacements(gridLayout)

    editor.applyWidgetPlacements(placements)

    const nextLayout = editor.getLayout()

    this.manager.setDraftLayout(nextLayout)

    return nextLayout
  }

  updateWidgetSettings(widgetId, settings) {
    const editor = this.createLayoutEditor()

    if (!editor) {
      return null
    }

    const widget = editor.updateWidgetSettings(widgetId, settings)

    this.manager.setDraftLayout(editor.getLayout())

    return widget
  }

  removeWidget(widgetId) {
    const editor = this.createLayoutEditor()

    if (!editor) {
      return null
    }

    const widget = editor.removeWidget(widgetId)

    this.manager.setDraftLayout(editor.getLayout())

    const { selectedWidgetId } = this.manager.getState()

    if (String(selectedWidgetId) === String(widgetId)) {
      this.manager.clearWidgetSelection()
    }

    return widget
  }
}
