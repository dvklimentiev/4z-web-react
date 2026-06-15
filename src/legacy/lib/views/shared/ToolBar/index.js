import { GMain } from "@/helpers/ui/index.js"
import EventEmitter from '@/lib/dispatcher/EventEmitter.js'
import './main.scss'

export default function UIToolBar(data){ //
	let bundle = this
	let UI_Events = new EventEmitter()
	bundle.items = []

	function __constructor(data){
		bundle.on = function(e, callback){
			UI_Events.on(e, callback)
		}
		bundle.on("select", function(e){
			if (typeof bundle.onselect === "function" ) bundle.onselect(e)
		})
		bundle.onselect = function(e){
			/* ... */
		}
		bundle.element = new ElementBox()

		bundle.addItem = function(options){
			if (bundle.getItem(options.name)) return
			let _item = bundle.element.addItem(options)
				_item.name = options.name
			let i = bundle.items.push(_item)
			_item.addEventListener("click", function(e){
				UI_Events.emit("select", {index: i - 1 , name: options.name, target: _item})
			})
			
			return _item
		}
		bundle.getItem = function(name){
			let result = null
			bundle.items.forEach((item) => {
				if (item.name == name) { 
					result = item
				 }
			}) 
			return result
		}
		bundle.removeItem = function(name){
			bundle.items.forEach((item, index) => {
				if (item.name == name) { 
					item.remove()
					bundle.items.splice(index + 1, 1)
				 } })
		}
		bundle.select = function(i){
			if (bundle.items[i]) bundle.items[i].select()
			else if (i === -1) bundle.element.clearSelect()
			else return
		}
		bundle.setData = function(elements){
			if (elements instanceof Array){
				for (let i = 0; i<elements.length; i++){
					bundle.addItem(elements[i])
				}
			}
		}
		bundle.badge = function(i, num){
				if (GMain.isElement(this.items[i])) this.items[i].badge(num)
		}

		if (data) bundle.setData(data)
	}

	function ElementBox(){
		let UI_Element_Bound = document.createElement("ul")
			UI_Element_Bound.classList.add("menu")
			UI_Element_Bound.classList.add("tab__controls")

		UI_Element_Bound.addItem = function(options){
			let _item = new ElementItem(options)
			return this.appendChild(_item)
		}
		UI_Element_Bound.clearSelect = function(e){
			let _items = this.childNodes
			for (var i = 0; i < _items.length; i++) {
				_items[i].classList.remove("tab__controls-item--active")
			}
		}
		return UI_Element_Bound
	}
	function ElementItem(options){
		let UI_Element_Bound = document.createElement("li")
			UI_Element_Bound.classList.add("menu__item")
			UI_Element_Bound.classList.add("tab__controls-item")
			UI_Element_Bound.setAttribute("title", options.caption)

		let mLink = document.createElement("span")
			mLink.classList.add("menu__link")
		let mIcon = document.createElement("div")
			mIcon.classList.add("icon-block")
		let mIconImg = document.createElement("div")
			mIconImg.classList.add("icon-block__img")
			mIconImg.classList.add("icon_" + options.name)
			
		let mBadge = new ElementBadge("badge__" + options.name)
			
			mIconImg.appendChild(mBadge)
			mIcon.appendChild(mIconImg)
		let mText = document.createElement("div")
			mText.classList.add("icon-block__text")
			mText.innerHTML = options.caption
			
			mLink.appendChild(mIcon)
			mLink.appendChild(mText)
			
		UI_Element_Bound.appendChild(mLink)
		UI_Element_Bound.addEventListener("click",function(e){
			this.select()
		})
		UI_Element_Bound.clearSelect = function(e){
			let _items = this.parentElement.childNodes
			for (var i = 0; i < _items.length; i++) {
				_items[i].classList.remove("tab__controls-item--active")
			}
		}
		UI_Element_Bound.badge = function(num){
				mBadge.set(num)
		}
		UI_Element_Bound.select = function(e){
			UI_Element_Bound.clearSelect()
			this.classList.add("tab__controls-item--active")
		}
		return UI_Element_Bound
	}
	function ElementBadge(name){
			let UI_Element_Bound =  document.createElement("span")
				UI_Element_Bound.classList.add("counter")
				UI_Element_Bound.classList.add(name)
				UI_Element_Bound.set = function(num){
						if (typeof num === "number" && num >0 && num < 100) {
							UI_Element_Bound.innerHTML = +num
							this.classList.add("counter_visible")
						} else if (typeof num === "number" && num > 99) {
							UI_Element_Bound.innerHTML = "99+"
							this.classList.add("counter_visible")
						} else {
							UI_Element_Bound.innerHTML = +0
							this.classList.remove("counter_visible")
						}
					}
			return UI_Element_Bound
	}

	__constructor(data)
}