import SchemeListSettingsEditorPresenter from '../presenter/SchemeListSettingsEditorPresenter'
import SchemeListSettingsEditorManager from './SchemeListSettingsEditorManager'

export default class SchemeListSettingsEditorFactory {
  static create({ schemesManager, unitId, settings, onChange }) {
    const manager = new SchemeListSettingsEditorManager(settings)

    const presenter = new SchemeListSettingsEditorPresenter({
      manager,
      schemesManager,
      unitId,
      onChange,
    })

    return {
      presenter,
    }
  }
}
