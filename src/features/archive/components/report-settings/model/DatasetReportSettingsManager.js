import DatasetReportSettingsState from './DatasetReportSettingsState'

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
      error: '',
    })
  }

  setFileName(fileName) {
    this.update({
      fileName: typeof fileName === 'string' ? fileName : '',
      fieldErrors: withoutFieldError(this.state.fieldErrors, 'fileName'),
      error: '',
    })
  }

  setDateStart(dateStart) {
    this.update({
      dateStart: typeof dateStart === 'string' ? dateStart : '',
      fieldErrors: withoutFieldError(this.state.fieldErrors, 'dateStart'),
      error: '',
    })
  }

  setDateFinish(dateFinish) {
    this.update({
      dateFinish: typeof dateFinish === 'string' ? dateFinish : '',
      fieldErrors: withoutFieldError(this.state.fieldErrors, 'dateFinish'),
      error: '',
    })
  }

  setParameterIncluded(parameterId, isIncluded) {
    const parameters = copyParameters(this.state.parameters)

    const parameter = parameters.find((item) => item.id === parameterId)

    if (!parameter) {
      throw new Error('Параметр настроек отчёта не найден.')
    }

    parameter.isIncluded = Boolean(isIncluded)

    this.update({
      parameters,
      fieldErrors: withoutFieldError(this.state.fieldErrors, 'parameters'),
      error: '',
    })
  }

  setParameterDisplayName(parameterId, displayName) {
    const parameters = copyParameters(this.state.parameters)

    const parameter = parameters.find((item) => item.id === parameterId)

    if (!parameter) {
      throw new Error('Параметр настроек отчёта не найден.')
    }

    parameter.displayName = typeof displayName === 'string' ? displayName : ''

    this.update({
      parameters,
      fieldErrors: withoutFieldError(this.state.fieldErrors, 'parameters'),
      error: '',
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

  setError(error) {
    this.update({
      error: error instanceof Error ? error.message : String(error || ''),
    })
  }

  startSaving() {
    this.update({
      isSaving: true,
      fieldErrors: {},
      error: '',
    })
  }

  finishSaving() {
    this.update({
      isSaving: false,
      fieldErrors: {},
      error: '',
    })
  }

  failSaving(error) {
    const message =
      error instanceof Error
        ? error.message
        : String(error || 'Не удалось сохранить настройки отчёта.')

    this.update({
      isSaving: false,
      error: message,
    })
  }
}
