import EventEmitter from '@/lib/dispatcher/EventEmitter.js'

export default class UIView extends EventEmitter {
	constructor(){
		super()
		let bound = this
		// bound.events = new EventEmitter()
		bound.element = null
		
		// bound.on = function(event, callback){
		// 	bound.events.on(event, callback)
		// }
		// bound.once = function (event, listener) {
		// 	bound.events.once(event, listener)
		// }
		// bound.emit = function(event, data){
		// 	bound.events.emit(event, data)
		// }
		bound.on("command", function(data){
			if (typeof bound.oncommand === 'function') bound.oncommand(data)
		})
		bound.oncommand = (e)=>{ /* ... */ }
	}
	addSubView(v) {
		if (!(v instanceof UIView)) throw new Error('Illigal of \'view\' parameter')
    	if (!(this.element instanceof HTMLElement)) throw new Error('The HTML Element of view is undefined')
		this.element.addSubView(v)
		return v 
  	}
}