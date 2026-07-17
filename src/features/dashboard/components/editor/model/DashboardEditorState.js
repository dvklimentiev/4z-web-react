export default class DashboardEditorState {
  constructor() {
    this.isEditing = false
    this.draftLayout = null
    this.selectedWidgetId = null
    this.isWidgetPickerOpen = false

    Object.seal(this)
  }
}
