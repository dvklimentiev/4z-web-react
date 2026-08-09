import DatasetReportSettingsPresenter from '../presenter/DatasetReportSettingsPresenter'
import DatasetReportSettingsManager from './DatasetReportSettingsManager'
import DatasetReportSettingsModel from './DatasetReportSettingsModel'

export default class DatasetReportSettingsFactory {
  static create({
    dataset = null,
    proxy = null,
    settings = null,
    onSave,
  } = {}) {
    const model = new DatasetReportSettingsModel()

    const initialData = model.createInitialData({
      dataset,
      proxy,
      settings,
    })

    const manager = new DatasetReportSettingsManager(initialData)

    const presenter = new DatasetReportSettingsPresenter({
      manager,
      model,
      onSave,
    })

    return {
      manager,
      model,
      presenter,
    }
  }
}
