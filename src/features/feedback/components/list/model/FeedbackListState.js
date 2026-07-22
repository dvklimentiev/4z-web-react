export default class FeedbackListState {
  constructor() {
    this.feedbacks = []
    this.isLoading = false
    this.error = ''

    Object.seal(this)
  }
}
