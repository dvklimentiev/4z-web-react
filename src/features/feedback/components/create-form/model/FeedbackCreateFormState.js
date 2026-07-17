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
    this.error = ''

    Object.seal(this)
  }
}
