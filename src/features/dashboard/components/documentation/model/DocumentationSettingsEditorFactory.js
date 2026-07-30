import DocumentationSettingsEditorPresenter from '../presenter/DocumentationSettingsEditorPresenter'
import DocumentationSettingsEditorManager from './DocumentationSettingsEditorManager'

export default class DocumentationSettingsEditorFactory {
  static create({ settings, onChange } = {}) {
    const manager = new DocumentationSettingsEditorManager(settings)

    const presenter = new DocumentationSettingsEditorPresenter({
      manager,
      onChange,
    })

    return {
      manager,
      presenter,
    }
  }
}
