function copyParameter(parameter = {}) {
  const originalName =
    typeof parameter.originalName === 'string' ? parameter.originalName : ''

  return {
    id: parameter.id ?? null,
    originalName,
    displayName:
      typeof parameter.displayName === 'string'
        ? parameter.displayName
        : originalName,
    isIncluded: parameter.isIncluded !== false,
  }
}

export default class DatasetReportSettingsState {
  constructor({
    reportTitle = '',
    fileName = '',
    dateStart = '',
    dateFinish = '',
    parameters = [],
  } = {}) {
    this.reportTitle = typeof reportTitle === 'string' ? reportTitle : ''

    this.fileName = typeof fileName === 'string' ? fileName : ''

    this.dateStart = typeof dateStart === 'string' ? dateStart : ''

    this.dateFinish = typeof dateFinish === 'string' ? dateFinish : ''

    this.parameters = Array.isArray(parameters)
      ? parameters.map(copyParameter)
      : []

    this.fieldErrors = {}
    this.error = null
    this.isSaving = false

    Object.seal(this)
  }
}
