import {
  SchemeListSettingsEditorFactory,
  SchemeListWidgetFactory,
} from '../../features/dashboard'
import { createSchemesManager } from '../../features/schemes'

export default class DashboardPresenterFactory {
  constructor({ connector, unitId, schemeNavigator }) {
    const normalizedUnitId = Number(unitId)

    if (!Number.isFinite(normalizedUnitId) || normalizedUnitId <= 0) {
      throw new Error('Invalid dashboard unit id.')
    }

    if (!schemeNavigator || typeof schemeNavigator.openScheme !== 'function') {
      throw new Error('Invalid scheme navigator.')
    }

    this.unitId = normalizedUnitId
    this.schemeNavigator = schemeNavigator
    this.schemesManager = createSchemesManager(connector)

    Object.seal(this)
  }

  createSchemeListWidgetPresenter(settings) {
    return SchemeListWidgetFactory.create({
      schemesManager: this.schemesManager,
      schemeNavigator: this.schemeNavigator,
      unitId: this.unitId,
      settings,
    }).presenter
  }

  createSchemeListSettingsEditorPresenter({ settings, onChange }) {
    return SchemeListSettingsEditorFactory.create({
      schemesManager: this.schemesManager,
      unitId: this.unitId,
      settings,
      onChange,
    }).presenter
  }
}
