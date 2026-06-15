import EventEmitter from '@/lib/dispatcher/EventEmitter.js'
import UIChartNode from '../Elements/UIChartNode.js'

export default class ChartClipboard {
    constructor() {
      let bundle = this
      bundle.events = new EventEmitter()
		  bundle.element = null
		
		  bundle.on = function(event, callback){
			  bundle.events.on(event, callback)
		  }
		  bundle.emit = function(event, data){
			  bundle.events.emit(event, data)
		  }

      bundle.items = []

      Object.seal(bundle)
    }
    write(a) {
      if (a instanceof UIChartNode) this.items.push(a)
    }
    read() {
      return this.items.slice(-1).pop()
    }
    clear(){
      this.items = []
    }
  }