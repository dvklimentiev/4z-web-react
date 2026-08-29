export default class DatasetReportSettingsPresenter {
  constructor({ manager, model, onSave } = {}) {
    if (
      !manager ||
      typeof manager.getState !== 'function' ||
      typeof manager.setReportTitle !== 'function' ||
      typeof manager.setFileName !== 'function' ||
      typeof manager.setDateStart !== 'function' ||
      typeof manager.setDateFinish !== 'function' ||
      typeof manager.setParameterIncluded !== 'function' ||
      typeof manager.setParameterDisplayName !== 'function' ||
      typeof manager.setFieldErrors !== 'function' ||
      typeof manager.setError !== 'function' ||
      typeof manager.startSaving !== 'function' ||
      typeof manager.finishSaving !== 'function' ||
      typeof manager.failSaving !== 'function'
    ) {
      throw new Error('Invalid dataset report settings manager.')
    }

    if (!model || typeof model.createConfig !== 'function') {
      throw new Error('Invalid dataset report settings model.')
    }

    this.manager = manager
    this.model = model

    this.setOnSave(onSave)
  }

  setOnSave(onSave) {
    if (typeof onSave !== 'function') {
      throw new Error('Dataset report settings onSave is required.')
    }

    this.onSave = onSave
  }

  changeReportTitle(reportTitle) {
    this.manager.setReportTitle(reportTitle)
  }

  changeFileName(fileName) {
    this.manager.setFileName(fileName)
  }

  changeDateStart(dateStart) {
    this.manager.setDateStart(dateStart)
  }

  changeDateFinish(dateFinish) {
    this.manager.setDateFinish(dateFinish)
  }

  changeParameterIncluded(parameterId, isIncluded) {
    this.manager.setParameterIncluded(parameterId, isIncluded)
  }

  changeParameterDisplayName(parameterId, displayName) {
    this.manager.setParameterDisplayName(parameterId, displayName)
  }

  async submit() {
    const state = this.manager.getState()

    if (state.isSaving) {
      return null
    }

    let result

    try {
      result = this.model.createConfig(state)
    } catch (error) {
      this.manager.setError(error)

      return null
    }

    if (!result.isValid) {
      this.manager.setFieldErrors(result.fieldErrors)

      return null
    }

    this.manager.startSaving()

    try {
      await this.onSave(result.config)

      this.manager.finishSaving()

      return result.config
    } catch (error) {
      this.manager.failSaving(error)

      return null
    }
  }
}
