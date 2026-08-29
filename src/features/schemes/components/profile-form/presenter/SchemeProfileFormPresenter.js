export default class SchemeProfileFormPresenter {
  constructor({ manager, onSave }) {
    if (!manager || typeof manager.getState !== 'function') {
      throw new Error('Invalid scheme profile form manager.')
    }

    if (typeof onSave !== 'function') {
      throw new Error('Scheme profile onSave is required.')
    }

    this.manager = manager
    this.onSave = onSave
  }

  changeName(name) {
    this.manager.setName(name)
  }

  changeDescription(description) {
    this.manager.setDescription(description)
  }

  async submit() {
    const state = this.manager.getState()

    if (state.isSaving) {
      return null
    }

    const name = state.name.trim()
    const description = state.description.trim()

    if (!name) {
      this.manager.setError(null, 'nameRequired')

      return null
    }

    this.manager.startSaving()

    try {
      const result = await this.onSave({
        name,
        description,
      })

      if (result === null) {
        this.manager.failSaving(null, 'save')
        return null
      }

      this.manager.finishSaving()

      return result
    } catch (error) {
      this.manager.failSaving(error, 'save')

      return null
    }
  }
}
