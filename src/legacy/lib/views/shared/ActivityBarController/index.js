import { GMain } from '@/helpers/ui'

import './main.scss'

export default class UIActivityBarController {
	constructor(){
		let bundle = this
		bundle.history = []

		bundle.element = new ElementWrap()
		bundle.addScreen = function(screen){
			if (screen) bundle.element.appendChild(screen)
		}
		bundle.clear = function(e){
			let _items = bundle.element.childNodes
			for (var i = 0; i < _items.length; i++) {
				_items[i].classList.remove("tab__content-item--active")
			}
		}
		bundle.previous = function(){
			let screen = -1
			if (Array.isArray(bundle.history) && bundle.history.length) screen = bundle.history[0] 
			bundle.select(screen)
			return screen
		}
		bundle.select = function(index){
			if (bundle.history.length && bundle.history[0] == index) return
			if (GMain.isElement(bundle.element.childNodes[index + 1])) {
				this.clear()
				bundle.element.childNodes[index + 1].classList.add('tab__content-item--active')
				bundle.history.unshift(index)
				bundle.history.splice(2)
			}
		}
		bundle.reduce = function(b){
			if (b == undefined || b == true) {
				bundle.element.classList.add("__reduce")
			} else {
				bundle.element.classList.remove("__reduce")
			}
		}
		function ElementWrap(){
			let UI_Element_Bound = document.createElement("div")
					UI_Element_Bound.classList.add("tab__content")
	
			return UI_Element_Bound
		}
	}
}