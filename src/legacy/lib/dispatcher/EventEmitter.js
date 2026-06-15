export default class EventEmitter{
	constructor(){
		this.listeners = {}
	}
	on(e, callback) {
		if (this.listeners[e] == undefined) {
            this.listeners[e] = {}
		    this.listeners[e].eventProperty = {}
		    this.listeners[e].eventProperty.isOnOnce = false
			this.listeners[e].data = []
        }
		this.listeners[e].data.push(callback)
	}
	once(e, callback) {
		this.on(e, callback)
		this.listeners[e].eventProperty.isOnOnce = true
	}
	removeEventListener(e, callback) {
		this.listeners[e].data = this.listeners[e].data
			.filter(function (listener) { return listener !== callback; })
	}
	removeAllListener(e) {
		delete this.listeners[e]
	}
	emit(e, data) {
		if (this.listeners[e] == undefined || this.listeners[e].data == undefined) {
			return
		}
		let itObj = this
		this.listeners[e].data.forEach(function(listener){
			if(itObj.listeners[e].eventProperty.isOnOnce) {
				itObj.removeEventListener(e, itObj.listeners[e].data[0])
			}		
			if (typeof listener === "function") listener(data)
		})
	}
}  