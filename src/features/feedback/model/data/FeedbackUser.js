export default class FeedbackUser {
    constructor() {
        this.id = null
        this.name = null
        this.email = null
        this.phone = null
        this.job = null
        
        Object.seal(this)
    }
}