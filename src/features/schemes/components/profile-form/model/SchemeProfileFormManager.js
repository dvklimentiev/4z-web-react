import SchemeProfileFormState from './SchemeProfileFormState'

export default class SchemeProfileFormManager {
  constructor(profile = {}) {
    this.state = new SchemeProfileFormState(profile)

    this.snapshot = this.createSnapshot()
    this.listeners = new Set()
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
    })
  }

  setDescription(description) {
    this.update({
      description: typeof description === 'string' ? description : '',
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
    this.update({
      isSaving: false,
      error:
        error instanceof Error
          ? error.message
          : String(error || 'Не удалось сохранить схему'),
    })
  }
}
