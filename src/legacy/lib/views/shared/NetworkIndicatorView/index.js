import './main.scss';

export default class UINetworkIndicatorView {
	constructor(){
		let _bound = this
		_bound.element = document.createElement("div")
		_bound.element.classList.add("gwf_network-indicator--view")
		
		let wrap = document.createElement("div")
			wrap.classList.add("gwf_network-indicator--wrap")
		
		let indicator = document.createElement("div")
			indicator.classList.add("gwf_network-indicator--active")
		
		let caption = document.createElement("div")
			caption.classList.add("gwf_network-indicator--caption")
			caption.innerHTML = "Connection"

		_bound.element.appendChild(wrap)
		wrap.appendChild(indicator)
		wrap.appendChild(caption)		
	}
	begin(){
		let _bound = this
		_bound.element.classList.add("__enabled")
	}
	end(){
		let _bound = this
		_bound.element.classList.remove("__enabled")
	} 
}