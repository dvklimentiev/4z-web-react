import AboutState from '../data/AboutState'

function createErrorState(error) {
  const message =
    error instanceof Error
      ? error.message
      : typeof error === 'string'
        ? error
        : ''

  return Object.freeze({
    message: message.trim(),
  })
}

export default class AboutStateManager {
  constructor() {
    this.state = new AboutState()
    this.snapshot = this.createSnapshot()
    this.listeners = new Set()
  }

  createSnapshot() {
    return {
      licenses: [...this.state.licenses],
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

  update(patch) {
    Object.assign(this.state, patch)
    this.commit()
  }

  startLoading() {
    this.update({
      isLoading: true,
      error: null,
    })
  }

  finishLoading(licenses) {
    this.update({
      licenses: Array.isArray(licenses) ? licenses : [],
      isLoading: false,
      error: '',
    })
  }

  failLoading(error) {
    this.update({
      licenses: [],
      isLoading: false,
      error: createErrorState(error),
    })
  }
}
