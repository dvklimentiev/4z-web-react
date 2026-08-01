export default class AboutState {
  constructor() {
    this.licenses = []
    this.isLoading = true
    this.error = ''

    Object.seal(this)
  }
}
