export default class FeedbackUnit {
  constructor() {
    this.id = null
    this.name = null
    this.fullname = null
    this.inn = null
    this.email = null
    this.web = null

    Object.seal(this)
  }
}
