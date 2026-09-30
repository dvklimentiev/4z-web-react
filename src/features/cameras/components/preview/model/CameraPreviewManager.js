import CameraPreviewState from './CameraPreviewState'

export default class CameraPreviewManager {
  constructor() {
    this.state = new CameraPreviewState()
    this.listeners = new Set()
    this.snapshot = { ...this.state }
  }

  getState() {
    return this.snapshot
  }

  subscribe(listener) {
    this.listeners.add(listener)

    return () => {
      this.listeners.delete(listener)
    }
  }

  patch(changes) {
    Object.assign(this.state, changes)
    this.snapshot = { ...this.state }

    this.listeners.forEach((listener) => listener())
  }
}
