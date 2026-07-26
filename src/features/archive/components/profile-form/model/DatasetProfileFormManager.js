import DatasetProfileFormState from './DatasetProfileFormState'

export default class DatasetProfileFormManager {
  constructor(initialData = {}) {
    this.state = new DatasetProfileFormState(initialData)
    this.listeners = new Set()
    this.snapshot = this.createSnapshot()
  }

  createSnapshot() {
    return {
      ...this.state,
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

  setName(name) {
    this.update({
      name: typeof name === 'string' ? name : '',
      error: '',
    })
  }

  setDescription(description) {
    this.update({
      description: typeof description === 'string' ? description : '',
    })
  }

  clearParent() {
    this.update({
      parentId: null,
      parentName: '',
    })
  }

  setError(error) {
    this.update({
      error: typeof error === 'string' ? error : '',
    })
  }

  startSaving() {
    this.update({
      isSaving: true,
      error: '',
    })
  }

  finishSaving() {
    this.update({
      isSaving: false,
      error: '',
    })
  }

  failSaving(error) {
    const message =
      error instanceof Error
        ? error.message
        : String(error || 'Не удалось сохранить набор данных.')

    this.update({
      isSaving: false,
      error: message,
    })
  }
}
