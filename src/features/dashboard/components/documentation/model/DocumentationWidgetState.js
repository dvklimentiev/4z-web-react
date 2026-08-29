export default class DocumentationWidgetState {
  constructor() {
    this.links = []
    this.error = null

    Object.seal(this)
  }
}
