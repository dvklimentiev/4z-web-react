import './main.scss'

export default class UIOptionsMenuView {
	constructor(){
		let _bound = this
		_bound.element = document.createElement("div")
		_bound.element.classList.add("grv_dialog-menu--options")
	}
	show(){
		let _bound = this
		_bound.element.classList.add("__enabled")
	}
	hide(){
		let _bound = this
		_bound.element.classList.remove("__enabled")
	}
	toggle() {
		let _bound = this
		_bound.element.classList.toggle("__enabled")
	}
	add(el){
		if (el instanceof HTMLButtonElement) {
			let _bound = this
			let button = _bound.element.appendChild(el)
			button.addEventListener("click", e => { _bound.hide() })
		}
	}
}