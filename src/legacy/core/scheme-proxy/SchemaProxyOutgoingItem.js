export default class SchemaProxyOutgoingItem {
    constructor(it) {
        this.type 			= null		//Type of invocation
        this.value 			= null		//Value
        this.parameterId 	= null 		//ID of Parameter
        Object.seal(this)
        this.update(it)
    }
    update(data) {
        if (data instanceof Object) {
            if ("type" in data && typeof data.type == "string") this.type = data.type
            if ("parameterId" in data) this.parameterId = data.parameterId
            if ("value" in data) this.value = data.value
            
        }					
    }
    get data() {
        return {
            type: this.type,
            parameterId: this.parameterId,
            value: this.value,
        }
    }
    set data(value) {
        this.update(value)
    }
}