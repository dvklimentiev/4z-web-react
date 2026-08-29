import SchemeDetailState from './SchemeDetailState'
import { createErrorState } from '../../../../../shared/lib/errorState'

export default class SchemeDetailManager {
  constructor(initialState = {}) {
    this.state = new SchemeDetailState(initialState)

    this.snapshot = this.createSnapshot()
    this.listeners = new Set()
  }

  createSnapshot() {
    return {
      ...this.state,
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

    this.listeners.forEach((listener) => {
      listener()
    })
  }

  update(patch) {
    Object.assign(this.state, patch)
    this.commit()
  }

  toggleInfo() {
    const isInfoOpen = !this.state.isInfoOpen

    this.update({
      isInfoOpen,
    })

    return isInfoOpen
  }

  setInfoOpen(isInfoOpen) {
    this.update({
      isInfoOpen: Boolean(isInfoOpen),
    })
  }

  setInfoWidth(infoWidth) {
    const width = Number(infoWidth)

    if (!Number.isFinite(width)) {
      return
    }

    this.update({
      infoWidth: width,
    })
  }

  startResizing() {
    this.update({
      isResizing: true,
    })
  }

  stopResizing() {
    this.update({
      isResizing: false,
    })
  }

  setCommandError(error, fallbackCode = 'commandSend') {
    this.update({
      commandError: createErrorState(error, fallbackCode),
    })
  }

  clearCommandError() {
    this.update({
      commandError: null,
    })
  }
}
