export default class SchemeDetailState {
  constructor({ isInfoOpen = true, infoWidth = 350 } = {}) {
    this.isInfoOpen = Boolean(isInfoOpen)

    this.infoWidth = Number.isFinite(Number(infoWidth))
      ? Number(infoWidth)
      : 350

    this.isResizing = false
    this.commandError = null

    Object.seal(this)
  }
}
