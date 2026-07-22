import FeedbackListState from './FeedbackListState'

export default class FeedbackListManager {
  constructor() {
    this.state = new FeedbackListState()
    this.snapshot = this.createSnapshot()
    this.listeners = new Set()
  }

  createSnapshot() {
    return {
      feedbacks: [...this.state.feedbacks],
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

  setFeedbacks(feedbacks) {
    this.state.feedbacks = Array.isArray(feedbacks) ? feedbacks : []
    this.state.error = ''
    this.commit()
  }

  setError(error) {
    this.state.feedbacks = []
    this.state.error = typeof error === 'string' ? error : ''
    this.commit()
  }

  finishLoading() {
    this.state.isLoading = false
    this.commit()
  }
}
