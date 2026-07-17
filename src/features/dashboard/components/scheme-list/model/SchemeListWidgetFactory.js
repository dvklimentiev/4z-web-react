import { createSchemesManager } from '../../../../schemes'
import SchemeListWidgetPresenter from '../presenter/SchemeListWidgetPresenter'
import SchemeListSettings from './data/SchemeListSettings'
import SchemeListWidgetManager from './SchemeListWidgetManager'

export default class SchemeListWidgetFactory {
  static create({ connector, unitId, settings }) {
    const manager = new SchemeListWidgetManager()
    const schemesManager = createSchemesManager(connector)
    const schemeListSettings = new SchemeListSettings(settings)

    const presenter = new SchemeListWidgetPresenter({
      manager,
      schemesManager,
      settings: schemeListSettings,
      unitId,
    })

    return {
      manager,
      presenter,
      schemesManager,
      settings: schemeListSettings,
    }
  }
}
