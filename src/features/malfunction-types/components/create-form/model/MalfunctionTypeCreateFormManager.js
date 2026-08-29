import { createErrorState } from '../../../../../shared/lib/errorState'
import MalfunctionTypeCreateFormState, {
  createInitialMalfunctionTypeForm,
} from './MalfunctionTypeCreateFormState'

export default class MalfunctionTypeCreateFormManager {
  constructor() {
    this.state = new MalfunctionTypeCreateFormState()
    this.snapshot = this.createSnapshot()
    this.listeners = new Set()
  }

  createSnapshot() {
    return {
      form: { ...this.state.form },
      isSending: this.state.isSending,
      submitError: this.state.submitError,
      isLoading: this.state.isLoading,
      loadError: this.state.loadError,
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
    this.listeners.forEach((listener) => listener())
  }

  updateField(name, value) {
    if (!(name in this.state.form)) {
      return
    }

    this.state.form = {
      ...this.state.form,
      [name]: value,
    }

    this.state.submitError = null
    this.commit()
  }

  startLoading() {
    this.state.isLoading = true
    this.state.loadError = null
    this.commit()
  }

  setForm(type) {
    this.state.form = {
      name: typeof type?.name === 'string' ? type.name : '',
      description:
        typeof type?.description === 'string' ? type.description : '',
      level:
        type?.level === null || type?.level === undefined
          ? ''
          : String(type.level),
    }

    this.state.loadError = null
    this.state.submitError = null
    this.commit()
  }

  setLoadError(error, fallbackCode = 'load') {
    this.state.loadError = createErrorState(error, fallbackCode)
    this.commit()
  }

  finishLoading() {
    this.state.isLoading = false
    this.commit()
  }

  setSending(isSending) {
    this.state.isSending = isSending
    this.commit()
  }

  setSubmitError(error, fallbackCode = 'create') {
    this.state.submitError = createErrorState(error, fallbackCode)
    this.commit()
  }

  clearSubmitError() {
    this.state.submitError = null
    this.commit()
  }

  resetForm() {
    this.state.form = createInitialMalfunctionTypeForm()
    this.state.isSending = false
    this.state.submitError = null
    this.state.isLoading = false
    this.state.loadError = null
    this.commit()
  }
}
