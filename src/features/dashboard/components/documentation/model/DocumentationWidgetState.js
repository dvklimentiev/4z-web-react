export default class DocumentationWidgetState {
  constructor() {
    this.links = []
    this.error = ''

    Object.seal(this)
  }
}
