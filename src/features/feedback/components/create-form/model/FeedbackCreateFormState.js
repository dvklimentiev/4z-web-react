export default class FeedbackCreateFormState {
  constructor() {
    this.equipments = []
    this.form = {
      device: '',
      reason: 'malfunction',
      subject: '',
      message: '',
    }
    this.isLoading = true
    this.isSending = false
    this.error = null

    Object.seal(this)
  }
}
