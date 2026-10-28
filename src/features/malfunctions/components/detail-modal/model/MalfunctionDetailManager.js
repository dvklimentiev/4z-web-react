import { createErrorState } from '../../../../../shared/lib/errorState'
import MalfunctionDetailState from './MalfunctionDetailState'

export default class MalfunctionDetailManager {
  constructor() {
    this.state = new MalfunctionDetailState()
    this.snapshot = this.createSnapshot()
    this.listeners = new Set()
  }

  createSnapshot() {
    return {
      item: this.state.item,
      isLoading: this.state.isLoading,
      error: this.state.error,
      malfunctionType: this.state.malfunctionType,
      isStateUpdating: this.state.isStateUpdating,
      stateUpdateError: this.state.stateUpdateError,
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
    this.state.item = null
    this.state.malfunctionType = null
    this.state.isLoading = true
    this.state.error = null
    this.state.isStateUpdating = false
    this.state.stateUpdateError = null
    this.commit()
  }

  setItem(item, malfunctionType = null) {
    this.state.item = item
    this.state.malfunctionType = malfunctionType
    this.state.error = null
    this.state.stateUpdateError = null
    this.commit()
  }

  startStateUpdating() {
    this.state.isStateUpdating = true
    this.state.stateUpdateError = null
    this.commit()
  }

  setItemState(state) {
    if (this.state.item) {
      this.state.item.state = state
    }

    this.state.stateUpdateError = null
    this.commit()
  }

  setStateUpdateError(error, fallbackCode = 'stateUpdate') {
    this.state.stateUpdateError = createErrorState(error, fallbackCode)
    this.commit()
  }

  finishStateUpdating() {
    this.state.isStateUpdating = false
    this.commit()
  }

  setError(error, fallbackCode = 'detailLoad') {
    this.state.item = null
    this.state.malfunctionType = null
    this.state.error = createErrorState(error, fallbackCode)
    this.state.isStateUpdating = false
    this.state.stateUpdateError = null
    this.commit()
  }

  finishLoading() {
    this.state.isLoading = false
    this.commit()
  }

  reset() {
    this.state = new MalfunctionDetailState()
    this.commit()
  }
}
