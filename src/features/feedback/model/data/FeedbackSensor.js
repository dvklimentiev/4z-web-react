export default class FeedbackSensor {
    constructor() {
        this.id = null
        this.name = null
        this.manufacturer = null
        this.description = null        
        Object.seal(this)
    }
}