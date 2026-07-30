import DashboardEditorState from './DashboardEditorState'

export default class DashboardEditorManager {
  constructor() {
    this.state = new DashboardEditorState()
    this.snapshot = this.createSnapshot()
    this.listeners = new Set()
  }

  createSnapshot() {
    return {
      isEditing: this.state.isEditing,
      draftLayout: this.state.draftLayout,
      selectedWidgetId: this.state.selectedWidgetId,
      isWidgetPickerOpen: this.state.isWidgetPickerOpen,
    }
  }

  subscribe(listener) {
    this.listeners.add(listener)

    return () => {
      this.listeners.delete(listener)
    }
  }

  getState() {
    return this.snapshot
  }

  commit() {
    this.snapshot = this.createSnapshot()
    this.listeners.forEach((listener) => listener())
  }

  update(patch) {
    Object.assign(this.state, patch)
    this.commit()
  }

  startEditing(draftLayout) {
    this.update({
      isEditing: true,
      draftLayout,
      selectedWidgetId: null,
      isWidgetPickerOpen: false,
    })
  }

  finishEditing() {
    this.update({
      isEditing: false,
      draftLayout: null,
      selectedWidgetId: null,
      isWidgetPickerOpen: false,
    })
  }

  setDraftLayout(draftLayout) {
    this.update({
      draftLayout,
    })
  }

  selectWidget(widgetId) {
    this.update({
      selectedWidgetId: widgetId,
      isWidgetPickerOpen: false,
    })
  }

  clearWidgetSelection() {
    this.update({
      selectedWidgetId: null,
    })
  }

  openWidgetPicker() {
    this.update({
      selectedWidgetId: null,
      isWidgetPickerOpen: true,
    })
  }

  closeWidgetPicker() {
    this.update({
      isWidgetPickerOpen: false,
    })
  }
}
