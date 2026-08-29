export default class MalfunctionTypeListState {
  constructor() {
    this.items = []
    this.isLoading = false
    this.deletingId = null
    this.error = null
    this.deleteError = null

    Object.seal(this)
  }
}
