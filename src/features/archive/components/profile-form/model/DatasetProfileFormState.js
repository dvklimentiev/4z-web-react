export default class DatasetProfileFormState {
  constructor({ dataset = null, parent = null } = {}) {
    this.name = typeof dataset?.name === 'string' ? dataset.name : ''

    this.description =
      typeof dataset?.description === 'string' ? dataset.description : ''

    this.parentId = parent?.id ?? null

    this.parentName = typeof parent?.name === 'string' ? parent.name : ''

    this.isSaving = false
    this.error = null

    Object.seal(this)
  }
}
