import FeedbackCreateFormState from './FeedbackCreateFormState'
import { createErrorState } from '../../../../../shared/lib/errorState'

export default class FeedbackCreateFormManager {
  constructor() {
    this.state = new FeedbackCreateFormState()
    this.snapshot = this.createSnapshot()
    this.listeners = new Set()
  }

  createSnapshot() {
    return {
      equipments: this.state.equipments,
      form: { ...this.state.form },
      isLoading: this.state.isLoading,
      isSending: this.state.isSending,
      error: this.state.error,
    }
  }

  subscribe(listener) {
    this.listeners.add(listener)

    return () => {
      this.listeners.delete(listener)
    }
  }

  notify() {
    this.listeners.forEach((listener) => listener())
  }

  getState() {
    return this.snapshot
  }

  commit() {
    this.snapshot = this.createSnapshot()
    this.notify()
  }

  reset() {
    this.state = new FeedbackCreateFormState()
    this.commit()
  }

  setEquipments(equipments) {
    this.state.equipments = equipments
    this.commit()
  }

  setLoading(isLoading) {
    this.state.isLoading = isLoading
    this.commit()
  }

  setSending(isSending) {
    this.state.isSending = isSending
    this.commit()
  }

  setError(error, fallbackCode = 'create') {
    this.state.error = createErrorState(error, fallbackCode)
    this.commit()
  }

  updateFormField(name, value) {
    this.state.form = {
      ...this.state.form,
      [name]: value,
    }

    this.commit()
  }

  clearError() {
    this.state.error = null
    this.commit()
  }
}
