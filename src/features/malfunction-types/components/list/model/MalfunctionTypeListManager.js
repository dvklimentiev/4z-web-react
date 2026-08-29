import { createErrorState } from '../../../../../shared/lib/errorState'
import MalfunctionTypeListState from './MalfunctionTypeListState'

export default class MalfunctionTypeListManager {
  constructor() {
    this.state = new MalfunctionTypeListState()
    this.snapshot = this.createSnapshot()
    this.listeners = new Set()
  }

  createSnapshot() {
    return {
      items: [...this.state.items],
      isLoading: this.state.isLoading,
      deletingId: this.state.deletingId,
      error: this.state.error,
      deleteError: this.state.deleteError,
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

  setItems(items) {
    this.state.items = Array.isArray(items) ? items : []
    this.state.error = null
    this.commit()
  }

  setError(error, fallbackCode = 'listLoad') {
    this.state.items = []
    this.state.error = createErrorState(error, fallbackCode)
    this.commit()
  }

  finishLoading() {
    this.state.isLoading = false
    this.commit()
  }

  startDeleting(id) {
    this.state.deletingId = id
    this.state.deleteError = null
    this.commit()
  }

  removeItem(id) {
    this.state.items = this.state.items.filter((item) => item.id !== id)
    this.state.deleteError = null
    this.commit()
  }

  setDeleteError(error, fallbackCode = 'remove') {
    this.state.deleteError = createErrorState(error, fallbackCode)
    this.commit()
  }

  finishDeleting() {
    this.state.deletingId = null
    this.commit()
  }

  clearDeleteError() {
    this.state.deleteError = null
    this.commit()
  }
}
