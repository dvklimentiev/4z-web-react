import { notificationStore } from '../../../../../shared/ui/notifications/notificationStore'
import { pdfExportStore } from '../../report/model/pdfExportStore'

const MIN_INFO_WIDTH = 260
const MAX_INFO_WIDTH = 600
const MAX_INFO_RATIO = 0.4

const MIN_TABLE_WIDTH = 20
const MAX_TABLE_WIDTH = 60

export default class DatasetDetailPresenter {
  constructor({
    manager,
    archiveManager,
    exporter,
    exportModel,
    filterModel,
    parametersModel,
    storage = null,
    onDatasetChange = null,
  } = {}) {
    if (
      !manager ||
      typeof manager.getState !== 'function' ||
      typeof manager.getDataset !== 'function' ||
      typeof manager.getProxy !== 'function' ||
      typeof manager.setValuesError !== 'function' ||
      typeof manager.setProxyFields !== 'function' ||
      typeof manager.startExport !== 'function' ||
      typeof manager.finishExport !== 'function' ||
      typeof manager.failExport !== 'function' ||
      typeof manager.clearExportError !== 'function' ||
      typeof manager.openReportSettings !== 'function' ||
      typeof manager.closeReportSettings !== 'function' ||
      typeof manager.setReportSettings !== 'function'
    ) {
      throw new Error('Invalid dataset detail manager.')
    }

    if (
      !archiveManager ||
      typeof archiveManager.get !== 'function' ||
      typeof archiveManager.getValues !== 'function' ||
      typeof archiveManager.updateProxy !== 'function'
    ) {
      throw new Error('Invalid archive manager.')
    }

    if (!exporter || typeof exporter.export !== 'function') {
      throw new Error('Invalid dataset exporter.')
    }

    if (!exportModel || typeof exportModel.load !== 'function') {
      throw new Error('Invalid dataset report export model.')
    }

    if (
      !filterModel ||
      typeof filterModel.getState !== 'function' ||
      typeof filterModel.changeStart !== 'function' ||
      typeof filterModel.changeFinish !== 'function' ||
      typeof filterModel.changeLevel !== 'function'
    ) {
      throw new Error('Invalid dataset filter model.')
    }

    if (
      !parametersModel ||
      typeof parametersModel.getExcludedIds !== 'function' ||
      typeof parametersModel.insert !== 'function' ||
      typeof parametersModel.replace !== 'function' ||
      typeof parametersModel.remove !== 'function'
    ) {
      throw new Error('Invalid dataset parameters model.')
    }

    this.manager = manager
    this.archiveManager = archiveManager
    this.exporter = exporter
    this.exportModel = exportModel
    this.storage = storage
    this.filterModel = filterModel
    this.parametersModel = parametersModel

    this.onDatasetChange =
      typeof onDatasetChange === 'function' ? onDatasetChange : null

    this.locale = null

    this.isInitialized = false
    this.valuesRequestId = 0
  }

  async initialize() {
    if (this.isInitialized) {
      return
    }

    this.isInitialized = true

    await this.loadValues()
  }

  setLocale(locale) {
    this.locale = locale
  }

  changeProxyField(field, value) {
    this.manager.setProxyField(field, value)
  }

  getFilterState() {
    return this.filterModel.getState(this.manager.getProxy())
  }

  applyFilterPatch(patch) {
    if (!patch) {
      return null
    }

    this.manager.setProxyFields(patch)

    return patch
  }

  changeFilterStart(part, value) {
    const patch = this.filterModel.changeStart(
      this.manager.getProxy(),
      part,
      value,
    )

    return this.applyFilterPatch(patch)
  }

  changeFilterFinish(part, value) {
    const patch = this.filterModel.changeFinish(
      this.manager.getProxy(),
      part,
      value,
    )

    return this.applyFilterPatch(patch)
  }

  changeFilterLevel(value) {
    const patch = this.filterModel.changeLevel(this.manager.getProxy(), value)

    return this.applyFilterPatch(patch)
  }

  async loadValues() {
    const requestId = ++this.valuesRequestId

    this.manager.startValuesLoading()

    try {
      const values = await this.archiveManager.getValues(
        this.manager.getProxy(),
      )

      if (requestId !== this.valuesRequestId) {
        return []
      }

      this.manager.finishValuesLoading(values)

      return values
    } catch (error) {
      if (requestId !== this.valuesRequestId) {
        return []
      }

      this.manager.failValuesLoading(error, 'valuesLoad')

      return []
    }
  }

  async applyProxy() {
    const requestId = ++this.valuesRequestId

    this.manager.startValuesLoading()

    try {
      const dataset = this.manager.getDataset()
      const proxy = this.manager.getProxy()

      await this.archiveManager.updateProxy(dataset.id, proxy)

      const updatedDataset = await this.archiveManager.get(dataset.id)

      if (requestId !== this.valuesRequestId) {
        return null
      }

      this.manager.setDataset(updatedDataset)
      this.onDatasetChange?.(updatedDataset)

      const values = await this.archiveManager.getValues(updatedDataset.proxy)

      if (requestId !== this.valuesRequestId) {
        return null
      }

      this.manager.finishValuesLoading(values)

      return updatedDataset
    } catch (error) {
      if (requestId !== this.valuesRequestId) {
        return null
      }

      this.manager.failValuesLoading(error, 'settingsApply')

      return null
    }
  }

  changePage(page) {
    const normalizedPage = Math.max(0, Math.trunc(Number(page) || 0))

    this.manager.setProxyField('page', normalizedPage)

    return this.applyProxy()
  }

  async saveParameters(ids, names) {
    const requestId = ++this.valuesRequestId

    this.manager.setParameters(ids, names)
    this.manager.startValuesLoading()

    try {
      const dataset = this.manager.getDataset()
      const proxy = this.manager.getProxy()

      await this.archiveManager.updateProxy(dataset.id, proxy)

      const updatedDataset = await this.archiveManager.get(dataset.id)

      if (requestId !== this.valuesRequestId) {
        return null
      }

      this.manager.setDataset(updatedDataset)
      this.onDatasetChange?.(updatedDataset)

      const values = await this.archiveManager.getValues(updatedDataset.proxy)

      if (requestId !== this.valuesRequestId) {
        return null
      }

      this.manager.finishValuesLoading(values)

      return updatedDataset
    } catch (error) {
      if (requestId !== this.valuesRequestId) {
        return null
      }

      this.manager.failValuesLoading(error, 'parametersSave')

      return null
    }
  }

  getExcludedParameterIds(ignoredIndex = -1) {
    return this.parametersModel.getExcludedIds(
      this.manager.getProxy(),
      ignoredIndex,
    )
  }

  applyParameterChange(createParameters) {
    try {
      const { ids, names } = createParameters()

      return this.saveParameters(ids, names)
    } catch (error) {
      this.manager.setValuesError(error)

      return null
    }
  }

  insertParameter(index, parameter) {
    return this.applyParameterChange(() =>
      this.parametersModel.insert(
        this.manager.getProxy(),
        index,
        parameter,
        this.locale,
      ),
    )
  }

  replaceParameter(index, parameter) {
    return this.applyParameterChange(() =>
      this.parametersModel.replace(
        this.manager.getProxy(),
        index,
        parameter,
        this.locale,
      ),
    )
  }

  removeParameter(index) {
    return this.applyParameterChange(() =>
      this.parametersModel.remove(this.manager.getProxy(), index),
    )
  }

  toggleInfo() {
    const isInfoOpen = this.manager.toggleInfo()

    if (this.storage) {
      try {
        this.storage.saveInfoOpen(isInfoOpen)
      } catch {
        // Ошибка хранилища не должна ломать панель.
      }
    }

    return isInfoOpen
  }

  startInfoResizing() {
    this.manager.startInfoResizing()
  }

  stopInfoResizing() {
    this.manager.stopInfoResizing()

    if (this.storage) {
      try {
        this.storage.saveInfoWidth(this.manager.getState().infoWidth)
      } catch {
        // Ошибка хранилища не должна ломать resize.
      }
    }
  }

  resizeInfo(pointerX, detailRight, detailWidth) {
    if (!this.manager.getState().isInfoResizing) {
      return
    }

    const maxWidth = Math.min(MAX_INFO_WIDTH, detailWidth * MAX_INFO_RATIO)

    const requestedWidth = detailRight - pointerX

    const infoWidth = Math.max(
      MIN_INFO_WIDTH,
      Math.min(maxWidth, requestedWidth),
    )

    this.manager.setInfoWidth(infoWidth)
  }

  startViewerResizing() {
    this.manager.startViewerResizing()
  }

  stopViewerResizing() {
    this.manager.stopViewerResizing()

    if (this.storage) {
      try {
        this.storage.saveTableWidth(this.manager.getState().tableWidth)
      } catch {
        // Ошибка хранилища не должна ломать resize.
      }
    }
  }

  resizeViewer(pointerX, viewerLeft, viewerWidth) {
    if (
      !this.manager.getState().isViewerResizing ||
      !Number.isFinite(viewerWidth) ||
      viewerWidth <= 0
    ) {
      return
    }

    const requestedWidth = ((pointerX - viewerLeft) / viewerWidth) * 100

    const tableWidth = Math.max(
      MIN_TABLE_WIDTH,
      Math.min(MAX_TABLE_WIDTH, requestedWidth),
    )

    this.manager.setTableWidth(tableWidth)
  }

  openReportSettings() {
    this.manager.openReportSettings()
  }

  closeReportSettings() {
    this.manager.closeReportSettings()
  }

  saveReportSettings(settings) {
    return this.manager.setReportSettings(settings)
  }

  async exportValues() {
    const state = this.manager.getState()

    if (pdfExportStore.getSnapshot().isExporting) {
      return false
    }

    if (!state.reportSettings) {
      this.manager.failExport(null, 'settingsRequired')

      return false
    }

    const reportName =
      state.reportSettings.reportTitle?.trim() || state.dataset.name || ''

    if (!this.manager.startExport()) {
      return false
    }
    let progressTimer = null

    try {
      const { proxy, rows, wasTruncated } = await this.exportModel.load(
        state.proxy,
        state.reportSettings,
        {
          onProgress: (progress) => {
            this.manager.setExportProgress(progress, 'loading')
          },
        },
      )

      this.manager.setExportProgress(60, 'building')

      const parameterCount = Math.max(1, state.reportSettings.parameters.length)

      // Начальная оценка времени сборки.
      // Позже можно уточнить по замерам реальных отчётов.
      const estimatedDuration = Math.min(
        30000,
        Math.max(3000, rows.length * parameterCount * 2),
      )

      const startedAt = Date.now()

      progressTimer = setInterval(() => {
        const elapsed = Date.now() - startedAt

        const progress = 60 + 35 * (1 - Math.exp(-elapsed / estimatedDuration))

        this.manager.setExportProgress(progress, 'building')
      }, 300)

      // Даём интерфейсу возможность обновиться перед сборкой PDF.
      await new Promise((resolve) => setTimeout(resolve, 0))

      const exported = await this.exporter.export({
        locale: this.locale,
        dataset: state.dataset,
        proxy,
        rows,
        settings: state.reportSettings,
        wasTruncated,
      })

      if (!exported) {
        throw new Error()
      }

      this.manager.finishExport()

      notificationStore.show({
        type: 'success',
        messageKey: 'archive.filters.notifications.ready',
        description: reportName,
      })

      return true
    } catch (error) {
      this.manager.failExport(error, 'build')

      notificationStore.show({
        type: 'error',
        messageKey: 'archive.filters.notifications.failed',
        description: reportName,
        duration: 12000,
      })

      return false
    } finally {
      if (progressTimer !== null) {
        clearInterval(progressTimer)
      }
    }
  }

  openExportNotice() {
    this.manager.openExportNotice()
  }

  closeExportNotice() {
    this.manager.closeExportNotice()
  }

  cancelRequests() {
    this.valuesRequestId += 1
    this.isInitialized = false
  }

  clearExportError() {
    this.manager.clearExportError()
  }
}
