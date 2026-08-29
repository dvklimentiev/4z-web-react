export default class FeedbackListState {
  constructor() {
    this.feedbacks = []
    this.isLoading = false
    this.error = null

    Object.seal(this)
  }
}
