export default class MalfunctionDetailState {
  constructor() {
    this.item = null
    this.malfunctionType = null
    this.isLoading = false
    this.error = null
    this.isStateUpdating = false
    this.stateUpdateError = null

    Object.seal(this)
  }
}
