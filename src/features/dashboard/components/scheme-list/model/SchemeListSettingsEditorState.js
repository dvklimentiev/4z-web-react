import SchemeListSettings from './data/SchemeListSettings'

export default class SchemeListSettingsEditorState {
  constructor(settings = {}) {
    const normalizedSettings =
      settings instanceof SchemeListSettings
        ? settings
        : new SchemeListSettings(settings)

    this.items = []
    this.selectedIds = [...normalizedSettings.schemeIds]
    this.search = ''

    this.isLoading = true
    this.error = null

    Object.seal(this)
  }
}
