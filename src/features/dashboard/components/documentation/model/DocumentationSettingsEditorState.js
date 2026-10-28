import DocumentationWidgetSettings from './data/DocumentationWidgetSettings'

export default class DocumentationSettingsEditorState {
  constructor(settings = {}) {
    const normalizedSettings =
      settings instanceof DocumentationWidgetSettings
        ? settings
        : new DocumentationWidgetSettings(settings)

    this.availableLinks = []
    this.selectedPresetIds = [...normalizedSettings.presetIds]

    this.customLinks = [...normalizedSettings.customLinks]

    this.customTitle = ''
    this.customUrl = ''
    this.error = null

    Object.seal(this)
  }
}
