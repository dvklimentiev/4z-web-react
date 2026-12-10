export default class DatasetDetailState {
  constructor({
    dataset = null,
    proxy = null,
    isInfoOpen = true,
    infoWidth = 350,
    tableWidth = 30,
  } = {}) {
    this.dataset = dataset
    this.proxy = proxy

    this.values = []
    this.isValuesLoading = false
    this.valuesError = null

    this.isInfoOpen = Boolean(isInfoOpen)

    this.infoWidth = Number.isFinite(Number(infoWidth))
      ? Number(infoWidth)
      : 350

    this.isInfoResizing = false

    this.tableWidth = Number.isFinite(Number(tableWidth))
      ? Number(tableWidth)
      : 30

    this.isViewerResizing = false

    this.isReportSettingsOpen = false
    this.reportSettings = null

    this.isExportNoticeOpen = false

    this.isExporting = false
    this.exportProgress = 0
    this.exportStage = null
    this.exportError = null

    Object.seal(this)
  }
}
