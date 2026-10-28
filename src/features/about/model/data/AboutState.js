export default class AboutState {
  constructor() {
    this.licenses = []
    this.isLoading = true
    this.error = null

    Object.seal(this)
  }
}
