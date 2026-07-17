import { createSchemesManager } from '../../../../schemes'
import SchemeListSettingsEditorPresenter from '../presenter/SchemeListSettingsEditorPresenter'
import SchemeListSettingsEditorManager from './SchemeListSettingsEditorManager'

export default class SchemeListSettingsEditorFactory {
  static create({ connector, unitId, settings, onChange }) {
    const manager = new SchemeListSettingsEditorManager(settings)

    const schemesManager = createSchemesManager(connector)

    const presenter = new SchemeListSettingsEditorPresenter({
      manager,
      schemesManager,
      unitId,
      onChange,
    })

    return {
      manager,
      presenter,
      schemesManager,
    }
  }
}
