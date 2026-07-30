export default class DatasetProfileFormPresenter {
  constructor({ manager, onSave } = {}) {
    if (
      !manager ||
      typeof manager.getState !== 'function' ||
      typeof manager.setName !== 'function' ||
      typeof manager.setDescription !== 'function' ||
      typeof manager.clearParent !== 'function' ||
      typeof manager.setError !== 'function' ||
      typeof manager.startSaving !== 'function' ||
      typeof manager.finishSaving !== 'function' ||
      typeof manager.failSaving !== 'function'
    ) {
      throw new Error('Invalid dataset profile form manager.')
    }

    this.manager = manager
    this.setOnSave(onSave)
  }

  setOnSave(onSave) {
    if (typeof onSave !== 'function') {
      throw new Error('Dataset profile onSave is required.')
    }

    this.onSave = onSave
  }

  changeName(name) {
    this.manager.setName(name)
  }

  changeDescription(description) {
    this.manager.setDescription(description)
  }

  clearParent() {
    this.manager.clearParent()
  }

  normalizeParentId(parentId) {
    if (parentId == null || parentId === '') {
      return null
    }

    const normalizedParentId = Number(parentId)

    if (!Number.isFinite(normalizedParentId) || normalizedParentId <= 0) {
      throw new Error('Некорректный родительский набор данных.')
    }

    return normalizedParentId
  }

  async submit() {
    const state = this.manager.getState()

    if (state.isSaving) {
      return null
    }

    const name = state.name.trim()
    const description = state.description.trim()

    if (!name) {
      this.manager.setError('Введите название набора данных.')

      return null
    }

    let parentId

    try {
      parentId = this.normalizeParentId(state.parentId)
    } catch (error) {
      this.manager.failSaving(error)

      return null
    }

    this.manager.startSaving()

    try {
      const result = await this.onSave({
        name,
        description,
        parentId,
      })

      if (result === null) {
        throw new Error('Не удалось сохранить набор данных.')
      }

      this.manager.finishSaving()

      return result
    } catch (error) {
      this.manager.failSaving(error)

      return null
    }
  }
}
