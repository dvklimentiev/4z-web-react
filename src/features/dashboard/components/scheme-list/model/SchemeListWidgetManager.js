import SchemeListWidgetState from './SchemeListWidgetState'

export default class SchemeListWidgetManager {
  constructor() {
    this.state = new SchemeListWidgetState()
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
    this.state.error = ''
    this.commit()
  }

  finishLoading(items) {
    this.state.items = Array.isArray(items) ? items : []
    this.state.isLoading = false
    this.state.error = ''
    this.commit()
  }

  failLoading(error) {
    this.state.items = []
    this.state.isLoading = false
    this.state.error = error
    this.commit()
  }
}
