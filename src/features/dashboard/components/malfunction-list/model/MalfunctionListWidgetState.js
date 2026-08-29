export default class MalfunctionListWidgetState {
  constructor() {
    this.items = []
    this.isLoading = true
    this.error = null

    Object.seal(this)
  }
}
