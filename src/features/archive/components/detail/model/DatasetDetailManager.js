import Dataset from '../../../model/data/Dataset'
import DatasetProxy from '../../../model/data/DatasetProxy'
import DatasetDetailState from './DatasetDetailState'
import { createErrorState } from '../../../../../shared/lib/errorState'
import { pdfExportStore } from '../../report/model/pdfExportStore'

const EDITABLE_PROXY_FIELDS = new Set([
  'values',
  'level',
  'aggregate',
  'frequency',
  'dateStart',
  'dateFinish',
  'sort',
  'page',
  'offset',
  'where',
])

function copyProxy(source) {
  const proxy = Object.assign(new DatasetProxy(), source)

  proxy.ids = Array.isArray(source?.ids) ? [...source.ids] : []

  proxy.names = Array.isArray(source?.names) ? [...source.names] : []

  return proxy
}

function copyReportSettings(settings) {
  if (settings == null) {
    return null
  }

  if (
    typeof settings !== 'object' ||
    Array.isArray(settings) ||
    !Array.isArray(settings.parameters)
  ) {
    throw new Error('Invalid dataset report settings.')
  }

  return {
    reportTitle: settings.reportTitle,
    fileName: settings.fileName,
    dateStart: settings.dateStart,
    dateFinish: settings.dateFinish,

    parameters: settings.parameters.map((parameter) => ({
      id: parameter.id,
      name: parameter.name,
    })),
  }
}

function validateDataset(dataset) {
  if (!(dataset instanceof Dataset)) {
    throw new Error('Dataset must be a Dataset.')
  }
}

export default class DatasetDetailManager {
  constructor({
    dataset,
    isInfoOpen = true,
    infoWidth = 350,
    tableWidth = 30,
  } = {}) {
    validateDataset(dataset)

    this.state = new DatasetDetailState({
      dataset,
      proxy: copyProxy(dataset.proxy),
      isInfoOpen,
      infoWidth,
      tableWidth,
    })

    this.snapshot = this.createSnapshot()
    this.listeners = new Set()
  }

  createSnapshot() {
    return {
      ...this.state,

      proxy: copyProxy(this.state.proxy),
      values: [...this.state.values],

      reportSettings: copyReportSettings(this.state.reportSettings),
    }
  }

  subscribe(listener) {
    this.listeners.add(listener)

    return () => {
      this.listeners.delete(listener)
    }
  }

  getState() {
    return this.snapshot
  }

  getDataset() {
    return this.state.dataset
  }

  getProxy() {
    return this.state.proxy
  }

  commit() {
    this.snapshot = this.createSnapshot()

    this.listeners.forEach((listener) => {
      listener()
    })
  }

  update(patch) {
    Object.assign(this.state, patch)
    this.commit()
  }

  setDataset(dataset) {
    validateDataset(dataset)

    this.update({
      dataset,
      proxy: copyProxy(dataset.proxy),
    })
  }

  setProxy(proxy) {
    if (!(proxy instanceof DatasetProxy)) {
      throw new Error('Proxy must be a DatasetProxy.')
    }

    this.update({
      proxy: copyProxy(proxy),
    })
  }

  setProxyField(field, value) {
    if (!EDITABLE_PROXY_FIELDS.has(field)) {
      throw new Error(`Dataset proxy field cannot be changed: ${field}`)
    }

    this.state.proxy[field] = value
    this.commit()
  }

  setProxyFields(patch) {
    if (!patch || typeof patch !== 'object' || Array.isArray(patch)) {
      throw new Error('Dataset proxy patch must be an object.')
    }

    const entries = Object.entries(patch)

    entries.forEach(([field]) => {
      if (!EDITABLE_PROXY_FIELDS.has(field)) {
        throw new Error(`Dataset proxy field cannot be changed: ${field}`)
      }
    })

    if (!entries.length) {
      return
    }

    entries.forEach(([field, value]) => {
      this.state.proxy[field] = value
    })

    this.commit()
  }

  setParameters(ids, names) {
    this.state.proxy.ids = Array.isArray(ids) ? [...ids] : []

    this.state.proxy.names = Array.isArray(names) ? [...names] : []

    this.commit()
  }

  startValuesLoading() {
    this.update({
      isValuesLoading: true,
      valuesError: null,
    })
  }

  finishValuesLoading(values) {
    this.update({
      values: Array.isArray(values) ? values : [],
      isValuesLoading: false,
      valuesError: null,
    })
  }

  failValuesLoading(error, fallbackCode = 'valuesLoad') {
    this.update({
      values: [],
      isValuesLoading: false,
      valuesError: createErrorState(error, fallbackCode),
    })
  }

  setValuesError(error, fallbackCode = 'valuesLoad') {
    this.update({
      isValuesLoading: false,
      valuesError: createErrorState(error, fallbackCode),
    })
  }

  clearValues() {
    this.update({
      values: [],
      valuesError: null,
    })
  }

  toggleInfo() {
    const isInfoOpen = !this.state.isInfoOpen

    this.update({
      isInfoOpen,
    })

    return isInfoOpen
  }

  setInfoOpen(isInfoOpen) {
    this.update({
      isInfoOpen: Boolean(isInfoOpen),
    })
  }

  setInfoWidth(infoWidth) {
    const width = Number(infoWidth)

    if (!Number.isFinite(width)) {
      return
    }

    this.update({
      infoWidth: width,
    })
  }

  startInfoResizing() {
    this.update({
      isInfoResizing: true,
    })
  }

  stopInfoResizing() {
    this.update({
      isInfoResizing: false,
    })
  }

  setTableWidth(tableWidth) {
    const width = Number(tableWidth)

    if (!Number.isFinite(width)) {
      return
    }

    this.update({
      tableWidth: width,
    })
  }

  startViewerResizing() {
    this.update({
      isViewerResizing: true,
    })
  }

  stopViewerResizing() {
    this.update({
      isViewerResizing: false,
    })
  }

  openReportSettings() {
    this.update({
      isReportSettingsOpen: true,
    })
  }

  closeReportSettings() {
    this.update({
      isReportSettingsOpen: false,
    })
  }

  setReportSettings(settings) {
    const reportSettings = copyReportSettings(settings)

    if (!reportSettings) {
      throw new Error('Dataset report settings are required.')
    }

    this.update({
      reportSettings,
      isReportSettingsOpen: false,
    })

    return copyReportSettings(reportSettings)
  }

  startExport() {
    if (!pdfExportStore.tryStart()) return false

    this.update({
      isExporting: true,
      exportProgress: 0,
      exportStage: 'loading',
      exportError: null,
    })

    return true
  }

  setExportProgress(progress, stage) {
    if (!this.state.isExporting) return

    const value = Number(progress)

    if (!Number.isFinite(value)) return

    this.update({
      exportProgress: Math.max(
        this.state.exportProgress,
        Math.min(95, Math.max(0, Math.round(value))),
      ),
      exportStage: stage ?? this.state.exportStage,
    })

    pdfExportStore.sync(this.state)
  }

  finishExport() {
    this.update({
      isExporting: false,
      exportProgress: 100,
      exportStage: 'ready',
      exportError: null,
    })

    pdfExportStore.sync(this.state)
  }

  failExport(error, fallbackCode = 'build') {
    this.update({
      isExporting: false,
      exportProgress: 0,
      exportStage: null,
      exportError: createErrorState(error, fallbackCode),
    })

    pdfExportStore.sync(this.state)
  }

  clearExportError() {
    this.update({
      exportError: null,
    })
  }

  openExportNotice() {
    this.update({
      isExportNoticeOpen: true,
    })
  }

  closeExportNotice() {
    this.update({
      isExportNoticeOpen: false,
    })
  }
}
