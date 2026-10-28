export default class MalfunctionTypeCreateFormPresenter {
  constructor({ manager, malfunctionTypesManager }) {
    if (!manager || !malfunctionTypesManager) {
      throw new Error('Malfunction type create form dependencies are required.')
    }

    this.manager = manager
    this.malfunctionTypesManager = malfunctionTypesManager
    this.loadRequestId = 0
  }

  changeField(name, value) {
    this.manager.updateField(name, value)
  }

  async load(typeId) {
    const id = Number(typeId)

    if (!Number.isInteger(id) || id <= 0) {
      this.manager.setLoadError(null, 'invalidId')
      return
    }

    const requestId = ++this.loadRequestId

    this.manager.startLoading()

    try {
      const type = await this.malfunctionTypesManager.get(id)

      if (requestId === this.loadRequestId) {
        this.manager.setForm(type)
      }
    } catch (error) {
      if (requestId === this.loadRequestId) {
        this.manager.setLoadError(error, 'load')
      }
    } finally {
      if (requestId === this.loadRequestId) {
        this.manager.finishLoading()
      }
    }
  }

  cancelLoading() {
    this.loadRequestId += 1
  }

  async submit({ unitId, typeId = null } = {}) {
    const { form } = this.manager.getState()

    const unit = Number(unitId)
    const id = typeId === null ? null : Number(typeId)
    const isEditing = typeId !== null
    const name = form.name.trim()
    const description = form.description.trim()
    const level = form.level === '' ? null : Number(form.level)

    this.manager.clearSubmitError()

    if (!Number.isInteger(unit) || unit <= 0) {
      this.manager.setSubmitError(null, 'invalidUnit')
      return null
    }

    if (isEditing && (!Number.isInteger(id) || id <= 0)) {
      this.manager.setSubmitError(null, 'invalidId')
      return null
    }

    if (!name) {
      this.manager.setSubmitError(null, 'nameRequired')
      return null
    }

    if (
      level !== null &&
      (!Number.isInteger(level) || level < 0 || level > 9)
    ) {
      this.manager.setSubmitError(null, 'levelInvalid')
      return null
    }

    const attributes = {
      unit,
      name,
      description,
    }

    if (level !== null) {
      attributes.level = level
    }

    this.manager.setSending(true)

    try {
      if (isEditing) {
        await this.malfunctionTypesManager.update({
          id,
          attr: attributes,
        })

        this.manager.resetForm()

        return id
      }

      const createdId = await this.malfunctionTypesManager.create({
        ...attributes,
        deleted: false,
      })

      this.manager.resetForm()

      return createdId
    } catch (error) {
      this.manager.setSubmitError(error, isEditing ? 'update' : 'create')
      return null
    } finally {
      this.manager.setSending(false)
    }
  }
}
