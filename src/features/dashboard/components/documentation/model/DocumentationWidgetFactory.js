import DocumentationWidgetPresenter from '../presenter/DocumentationWidgetPresenter'
import DocumentationWidgetSettings from './data/DocumentationWidgetSettings'
import DocumentationWidgetManager from './DocumentationWidgetManager'

export default class DocumentationWidgetFactory {
  static create({ settings } = {}) {
    const manager = new DocumentationWidgetManager()

    const widgetSettings =
      settings instanceof DocumentationWidgetSettings
        ? settings
        : new DocumentationWidgetSettings(settings)

    const presenter = new DocumentationWidgetPresenter({
      manager,
    })

    return {
      manager,
      presenter,
      settings: widgetSettings,
    }
  }
}
