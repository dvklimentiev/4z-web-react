import { createErrorState } from '../../../../../shared/lib/errorState'
import MalfunctionListWidgetState from './MalfunctionListWidgetState'

export default class MalfunctionListWidgetManager {
  constructor() {
    this.state = new MalfunctionListWidgetState()
    this.snapshot = this.createSnapshot()
    this.listeners = new Set()
  }

  createSnapshot() {
    return {
      items: [...this.state.items],
      isLoading: this.state.isLoading,
      error: this.state.error,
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

  startLoading() {
    this.state.isLoading = true
    this.state.error = null
    this.commit()
  }

  finishLoading(items) {
    this.state.items = Array.isArray(items) ? items : []
    this.state.isLoading = false
    this.state.error = null
    this.commit()
  }

  failLoading(error, fallbackCode = 'load') {
    this.state.items = []
    this.state.isLoading = false
    this.state.error = createErrorState(error, fallbackCode)
    this.commit()
  }
}
