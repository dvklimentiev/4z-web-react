import { createErrorState } from '../../../../../shared/lib/errorState'
import MalfunctionListState from './MalfunctionListState'

export default class MalfunctionListManager {
  constructor() {
    this.state = new MalfunctionListState()
    this.snapshot = this.createSnapshot()
    this.listeners = new Set()
  }

  createSnapshot() {
    return {
      items: [...this.state.items],
      isLoading: this.state.isLoading,
      error: this.state.error,
      updatingId: this.state.updatingId,
      updateError: this.state.updateError,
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

  startUpdating(id) {
    this.state.updatingId = id
    this.state.updateError = null
    this.commit()
  }

  setItemState(id, state) {
    const item = this.state.items.find(
      (candidate) => Number(candidate.id) === Number(id),
    )

    if (item) {
      item.state = state
      this.state.items = [...this.state.items]
    }

    this.state.updateError = null
    this.commit()
  }

  setUpdateError(error, fallbackCode = 'stateUpdate') {
    this.state.updateError = createErrorState(error, fallbackCode)
    this.commit()
  }

  finishUpdating() {
    this.state.updatingId = null
    this.commit()
  }

  reset() {
    this.state = new MalfunctionListState()
    this.commit()
  }
}
