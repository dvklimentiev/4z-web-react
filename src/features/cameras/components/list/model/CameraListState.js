export default class CameraListState {
  constructor() {
    this.items = []
    this.isLoading = false
    this.error = null
    this.page = 0
    this.hasLoaded = false
    this.search = ''
    this.enabled = null

    Object.seal(this)
  }
}
