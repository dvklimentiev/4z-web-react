export default class MalfunctionListState {
  constructor() {
    this.items = []
    this.isLoading = false
    this.error = null
    this.updatingId = null
    this.updateError = null

    Object.seal(this)
  }
}
