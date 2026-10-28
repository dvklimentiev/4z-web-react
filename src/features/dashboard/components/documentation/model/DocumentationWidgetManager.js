import DocumentationWidgetState from './DocumentationWidgetState'
import { createErrorState } from '../../../../../shared/lib/errorState'

export default class DocumentationWidgetManager {
  constructor() {
    this.state = new DocumentationWidgetState()
    this.snapshot = this.createSnapshot()
    this.listeners = new Set()
  }

  createSnapshot() {
    return {
      links: [...this.state.links],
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

  setLinks(links) {
    this.state.links = Array.isArray(links) ? links : []
    this.state.error = null
    this.commit()
  }

  setError(error, fallbackCode = 'initialize') {
    this.state.links = []
    this.state.error = createErrorState(error, fallbackCode)
    this.commit()
  }
}
