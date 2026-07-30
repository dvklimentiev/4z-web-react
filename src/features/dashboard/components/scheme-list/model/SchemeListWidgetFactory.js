import SchemeListWidgetPresenter from '../presenter/SchemeListWidgetPresenter'
import SchemeListSettings from './data/SchemeListSettings'
import SchemeListWidgetManager from './SchemeListWidgetManager'

export default class SchemeListWidgetFactory {
  static create({ schemesManager, schemeNavigator, unitId, settings }) {
    const manager = new SchemeListWidgetManager()

    const schemeListSettings =
      settings instanceof SchemeListSettings
        ? settings
        : new SchemeListSettings(settings)

    const presenter = new SchemeListWidgetPresenter({
      manager,
      schemesManager,
      schemeNavigator,
      settings: schemeListSettings,
      unitId,
    })

    return {
      presenter,
    }
  }
}
