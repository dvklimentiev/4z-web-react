export default class CameraPreviewState {
  constructor() {
    this.status = 'idle'
    this.stream = null
    this.errorCode = null

    Object.seal(this)
  }
}
