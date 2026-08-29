import DatasetReportSettingsState from './DatasetReportSettingsState'
import { createErrorState } from '../../../../../shared/lib/errorState'

function copyParameters(parameters) {
  return parameters.map((parameter) => ({
    ...parameter,
  }))
}

function withoutFieldError(fieldErrors, field) {
  const nextErrors = {
    ...fieldErrors,
  }

  delete nextErrors[field]

  return nextErrors
}

export default class DatasetReportSettingsManager {
  constructor(initialData = {}) {
    this.state = new DatasetReportSettingsState(initialData)
    this.listeners = new Set()
    this.snapshot = this.createSnapshot()
  }

  createSnapshot() {
    return {
      ...this.state,
      parameters: copyParameters(this.state.parameters),
      fieldErrors: {
        ...this.state.fieldErrors,
      },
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

  setReportTitle(reportTitle) {
    this.update({
      reportTitle: typeof reportTitle === 'string' ? reportTitle : '',
      fieldErrors: withoutFieldError(this.state.fieldErrors, 'reportTitle'),
      error: null,
    })
  }

  setFileName(fileName) {
    this.update({
      fileName: typeof fileName === 'string' ? fileName : '',
      fieldErrors: withoutFieldError(this.state.fieldErrors, 'fileName'),
      error: null,
    })
  }

  setDateStart(dateStart) {
    this.update({
      dateStart: typeof dateStart === 'string' ? dateStart : '',
      fieldErrors: withoutFieldError(this.state.fieldErrors, 'dateStart'),
      error: null,
    })
  }

  setDateFinish(dateFinish) {
    this.update({
      dateFinish: typeof dateFinish === 'string' ? dateFinish : '',
      fieldErrors: withoutFieldError(this.state.fieldErrors, 'dateFinish'),
      error: null,
    })
  }

  setParameterIncluded(parameterId, isIncluded) {
    const parameters = copyParameters(this.state.parameters)

    const parameter = parameters.find((item) => item.id === parameterId)

    if (!parameter) {
      throw new Error('Dataset report settings parameter was not found.')
    }

    parameter.isIncluded = Boolean(isIncluded)

    this.update({
      parameters,
      fieldErrors: withoutFieldError(this.state.fieldErrors, 'parameters'),
      error: null,
    })
  }

  setParameterDisplayName(parameterId, displayName) {
    const parameters = copyParameters(this.state.parameters)

    const parameter = parameters.find((item) => item.id === parameterId)

    if (!parameter) {
      throw new Error('Dataset report settings parameter was not found.')
    }

    parameter.displayName = typeof displayName === 'string' ? displayName : ''

    this.update({
      parameters,
      fieldErrors: withoutFieldError(this.state.fieldErrors, 'parameters'),
      error: null,
    })
  }

  setFieldErrors(fieldErrors) {
    this.update({
      fieldErrors:
        fieldErrors &&
        typeof fieldErrors === 'object' &&
        !Array.isArray(fieldErrors)
          ? { ...fieldErrors }
          : {},
    })
  }

  setError(error, fallbackCode = 'invalidState') {
    this.update({
      error: createErrorState(error, fallbackCode),
    })
  }

  startSaving() {
    this.update({
      isSaving: true,
      fieldErrors: {},
      error: null,
    })
  }

  finishSaving() {
    this.update({
      isSaving: false,
      fieldErrors: {},
      error: null,
    })
  }

  failSaving(error, fallbackCode = 'save') {
    this.update({
      isSaving: false,
      error: createErrorState(error, fallbackCode),
    })
  }
}
