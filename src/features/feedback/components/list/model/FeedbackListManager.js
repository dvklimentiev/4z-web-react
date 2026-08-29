import FeedbackListState from './FeedbackListState'
import { createErrorState } from '../../../../../shared/lib/errorState'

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
    this.state.error = null
    this.commit()
  }

  setFeedbacks(feedbacks) {
    this.state.feedbacks = Array.isArray(feedbacks) ? feedbacks : []
    this.state.error = null
    this.commit()
  }

  setError(error, fallbackCode = 'listLoad') {
    this.state.feedbacks = []
    this.state.error = createErrorState(error, fallbackCode)
    this.commit()
  }

  finishLoading() {
    this.state.isLoading = false
    this.commit()
  }
}
