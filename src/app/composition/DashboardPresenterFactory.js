import {
  MalfunctionListWidgetFactory,
  SchemeListSettingsEditorFactory,
  SchemeListWidgetFactory,
} from '../../features/dashboard'
import { createSchemesManager } from '../../features/schemes'
import { createMalfunctionsManager } from '../../features/malfunctions'

export default class DashboardPresenterFactory {
  constructor({ connector, unitId, schemeNavigator, malfunctionNavigator }) {
    const normalizedUnitId = Number(unitId)

    if (!Number.isFinite(normalizedUnitId) || normalizedUnitId <= 0) {
      throw new Error('Invalid dashboard unit id.')
    }

    if (!schemeNavigator || typeof schemeNavigator.openScheme !== 'function') {
      throw new Error('Invalid scheme navigator.')
    }

    if (
      !malfunctionNavigator ||
      typeof malfunctionNavigator.openMalfunction !== 'function'
    ) {
      throw new Error('Invalid malfunction navigator.')
    }

    this.unitId = normalizedUnitId
    this.schemeNavigator = schemeNavigator
    this.malfunctionNavigator = malfunctionNavigator
    this.schemesManager = createSchemesManager(connector)
    this.malfunctionsManager = createMalfunctionsManager(connector)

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

  createMalfunctionListWidgetPresenter() {
    return MalfunctionListWidgetFactory.create({
      malfunctionsManager: this.malfunctionsManager,
      malfunctionNavigator: this.malfunctionNavigator,
      unitId: this.unitId,
    }).presenter
  }
}
