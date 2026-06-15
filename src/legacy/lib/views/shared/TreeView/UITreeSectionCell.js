import UIAvatar from "UIKit/Avatar"
import UIPopupMenu from 'UIKit/PopupMenu'
import GRes from 'GRes'
import ITreeItemState from "./ITreeItemState.js"
import UITreeItemBadge from './UITreeItemBadge.js'
import EventEmitter from '@/lib/dispatcher/EventEmitter.js'
import { htmlspecialchars } from '@/helpers/utils/index.js'

export default class UITreeSectionCell extends HTMLLIElement {
	constructor(data, options) {
		super()
		let events = new EventEmitter()
		let bound = this

		bound.id = null
		bound.parent = null
		
		bound.on = function(event, callback){
			events.on(event, callback)
		}
		bound.emit = function(event, data){
			events.emit(event, data)
		}
		bound.onselect = function(e){
			/* ... */
		}
		bound.oncommand = function(e){
			/* ... */
		}
	
		bound.on("select",  function(e){
			if (typeof bound.onselect === 'function') bound.onselect(e)
		})
	
		bound.popupmenu = new UIPopupMenu().create(options)
		bound.popupmenu.on("select" , function(e){
			bound.emit("command", e)
		})
	
		bound.classList.add("objects-list__section")
		
		//let wrap = document.createElement('div')
		
		let elementList = document.createElement("div")
			elementList.classList.add("list-cell")
			elementList.classList.add("list-cell__section")

		let elementSection = document.createElement('ul')
			elementSection.classList.add("object__link--section")
	
		let iToggle =  document.createElement('div')
			iToggle.classList.add("object__link--toggle")

		let iContent = document.createElement('div')
			iContent.classList.add("object__link")

		
		let iAvatarWrap = document.createElement("div")
			iAvatarWrap.classList.add("object__link--avatar-wrap")
	
		let iAvatar = document.createElement("div")
			iAvatar.classList.add("object__link--avatar")
		
		
		let iAvatarLetter = UIAvatar.create()

		let iNetStatusWrap = document.createElement("div")
			iNetStatusWrap.classList.add("overview-list--status")
		let iNetStatus = iNetStatusWrap.appendChild(new ElementStatus(ITreeItemState.STATE_EXPECT))
			iNetStatusWrap.appendChild(iNetStatus)
			
			iAvatarWrap.appendChild(iAvatar)
			iAvatarWrap.appendChild(iNetStatusWrap)	
		
		let iStatus = new UITreeItemBadge()
		let iTitle = document.createElement("div")
			iTitle.classList.add("section__title")
		let iTitleName = document.createElement("p")
			iTitleName.classList.add("section__title--name")
	
		let titleDescription = document.createElement("p")
			titleDescription.classList.add("object__title--status")
	
		
		let iLastTime = document.createElement("div")
			iLastTime.classList.add("object__title--lasttime")
		let	pLastTime = document.createElement('p')
			
		iContent.appendChild(iAvatarWrap)
	
		iContent.appendChild(iLastTime)
		iContent.appendChild(iTitle)
		iContent.appendChild(iStatus.element)

		bound.appendChild(elementList)
		bound.appendChild(elementSection)

		elementList.appendChild(iToggle)
		elementList.appendChild(iContent)
		
		bound.subViewAvatar			= iAvatar.appendChild(iAvatarLetter)
		bound.subViewHeader			= iTitle.appendChild(iTitleName)	
		bound.subViewDescription 	= iTitle.appendChild(titleDescription)
		bound.subViewTime 			= iLastTime.appendChild(pLastTime)
		bound.subViewBadge 			= iStatus
		bound.subViewStatus 		= iNetStatus

		iContent.addEventListener("click", function(e){
			bound.emit("select", e)
			e.preventDefault()
		})

		iToggle.addEventListener("click", function(e){
			bound.toggle()
			e.preventDefault()
		})

		iContent.addEventListener("contextmenu", function(e){
			bound.emit("select", e)
			bound.popupmenu.show(e)
			e.preventDefault()
		})
		
		function ElementStatus (a) {
			let UI_Element_Bound = document.createElement("div")		
			let uStatusElement = document.createElement("div")
				uStatusElement.classList.add("gwf__netstatus")
			UI_Element_Bound.appendChild(uStatusElement)
			
			UI_Element_Bound.status = function(a){
				
				uStatusElement.classList.remove("__expect")
				uStatusElement.classList.remove("__disable")
				uStatusElement.classList.remove("__ready")
				uStatusElement.classList.remove("__blocked")
				
				switch(a) {
					case ITreeItemState.STATE_EXPECT:
						uStatusElement.classList.add("__expect")
					break	
					case ITreeItemState.STATE_READY:
						uStatusElement.classList.add("__ready")
					break
					case ITreeItemState.STATE_BLOCKED:
						uStatusElement.classList.add("__blocked")
					break
					case ITreeItemState.STATE_DISABLE:
					default: 
						uStatusElement.classList.add("__disable")
					break			
				}
			}
	
			if (a === true) UI_Element_Bound.status(true)
			return UI_Element_Bound
		}

		bound.addItem = function(item) {
			elementSection.appendChild(item)
		}
		bound.subviews = () => {
			return Array.from(elementSection.childNodes)
		}
		if (data) bound.setData(data)
		
	}
	setAvatar(name, src) {
		this.subViewAvatar.setData(name, src)
	}
	nodes() {
		return this.subviews()
	}
	activate(){
		this.classList.add('object__link--active')
	}
	unactivate(){
		this.classList.remove('object__link--active')
	}
	setName(name) {
		let _name = name ? htmlspecialchars(name) : "-"
		this.subViewHeader.innerHTML = _name
	}
	setDescription(text){
		this.subViewDescription.innerHTML = text
	}
	setLabel(state, count){
		let bound = this 
		if (count === undefined) count = 0
		if (state === undefined) state = ITreeItemState.STATE_READY
		
		if (count > 0) bound.subViewBadge.setData(ITreeItemState.STATE_UNREAD, count)
		else bound.subViewBadge.setData(state, 0)
		
		bound.subViewStatus.status(state)
	}
	setData(data){	
		this.id = data.id
		this.parent = data.parent
		
		this.setName(data.name)
		this.setLabel(data.state, data.count)

		if (typeof data.description == "string") {
			this.setDescription(data.description) 
		}
		this.setAvatar(data.name, data.avatar)
		this.popupmenu.enabled(GRes.Schemes.listSection.popupmenu.mode.normal) 
	}
	get isOpen() {
		let bound = this
		return bound.hasAttribute("open")
	}
	open() {
		let bound = this
		bound.setAttribute("open", "")
		bound.emit("toggle", {target: bound})
	}
	close() {
		let bound = this
		bound.removeAttribute("open")
		bound.emit("toggle", {target: bound})
	}
	toggle() {
		let bound = this
		bound.toggleAttribute("open")	
		bound.emit("toggle", {target: bound})
	}
}