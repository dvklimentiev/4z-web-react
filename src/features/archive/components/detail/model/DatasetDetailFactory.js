import DatasetDetailPresenter from '../presenter/DatasetDetailPresenter'
import DatasetDetailManager from './DatasetDetailManager'
import DatasetDetailStorage from './DatasetDetailStorage'
import DatasetFilterModel from './DatasetFilterModel'
import DatasetParametersModel from './DatasetParametersModel'
import DatasetPDFExporter from '../../report/DatasetPDFExporter'
import DatasetPDFReportBuilder from '../../report/model/DatasetPDFReportBuilder'
import DatasetReportExportModel from '../../report/model/DatasetReportExportModel'

export default class DatasetDetailFactory {
  static create({ dataset, archiveManager, onDatasetChange = null } = {}) {
    const storage = new DatasetDetailStorage()

    const settings = storage.getSettings()

    const manager = new DatasetDetailManager({
      dataset,
      ...settings,
    })

    const filterModel = new DatasetFilterModel()

    const parametersModel = new DatasetParametersModel()

    const reportBuilder = new DatasetPDFReportBuilder()

    const exporter = new DatasetPDFExporter({
      reportBuilder,
    })

    const exportModel = new DatasetReportExportModel({
      archiveManager,
    })

    const presenter = new DatasetDetailPresenter({
      manager,
      archiveManager,
      filterModel,
      parametersModel,
      exporter,
      storage,
      onDatasetChange,
      exportModel,
    })

    return {
      manager,
      presenter,
      filterModel,
      parametersModel,
      reportBuilder,
      exporter,
      storage,
      exportModel,
    }
  }
}
