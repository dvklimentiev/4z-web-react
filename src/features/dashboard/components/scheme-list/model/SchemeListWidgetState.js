export default class SchemeListWidgetState {
  constructor() {
    this.items = []
    this.isLoading = true
    this.error = null

    Object.seal(this)
  }
}
