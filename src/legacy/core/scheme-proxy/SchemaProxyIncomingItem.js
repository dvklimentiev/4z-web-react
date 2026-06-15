export default class SchemaProxyIncomingItem {
    constructor(it) {
        this.parameter 		= null		//Parameter Name
        this.type 			= null		//Datatype
        this.parameterId 	= null 		//ID of Parameter
        Object.seal(this)
        this.update(it)
    }
    update(data) {
        if (data instanceof Object) {
            if ("parameter" in data && typeof data.parameter == "string") this.parameter = data.parameter
            if ("type" in data && typeof data.type == "string") this.type = data.type
            if ("parameterId" in data) this.parameterId = data.parameterId
        }					
    }
    get data() {
        return {
            parameter: this.parameter,
            type: this.type,
            parameterId: this.parameterId
        }
    }
    set data(value) {
        this.update(value)
    }
}