import { createErrorState } from '../../../../../shared/lib/errorState'
import MalfunctionCreateFormState, {
  createInitialMalfunctionForm,
} from './MalfunctionCreateFormState'

export default class MalfunctionCreateFormManager {
  constructor() {
    this.state = new MalfunctionCreateFormState()
    this.snapshot = this.createSnapshot()
    this.listeners = new Set()
  }

  createSnapshot() {
    return {
      types: [...this.state.types],
      form: { ...this.state.form },
      isTypesLoading: this.state.isTypesLoading,
      isSending: this.state.isSending,
      typesError: this.state.typesError,
      submitError: this.state.submitError,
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

  setTypes(types) {
    this.state.types = Array.isArray(types) ? types : []
    this.state.typesError = null
    this.commit()
  }

  setTypesLoading(isLoading) {
    this.state.isTypesLoading = isLoading
    this.commit()
  }

  setTypesError(error) {
    this.state.types = []
    this.state.typesError = createErrorState(error, 'typesLoad')
    this.commit()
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
    this.state.form = createInitialMalfunctionForm()
    this.state.isSending = false
    this.state.submitError = null
    this.commit()
  }
}
