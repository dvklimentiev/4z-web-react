import UIView from "UIKit/View"
import UIActiveIndicator  from 'UIKit/ActiveIndicator/UIActiveIndicator.js'
import './main.scss'

export default class UIIndicatorsPanelView extends UIView {

	constructor(){
		super()
		this.items = []
		let indicationPane = document.createElement("div")
		indicationPane.classList.add("gwf_form-device--indication-pane")	
		this.element = indicationPane
	}
	add(tag, view) {
		let indicatorItem = document.createElement("div")
		indicatorItem.classList.add("gwf_item-cell--indicator-item")
		this.element.appendChild(indicatorItem)
		indicatorItem.appendChild(view.element)
		this.items[tag] = view
	}
	publish(tag, val) {
		let bound = this
		if (tag in this.items) { 
			switch(val) {
				case UIActiveIndicator.STATE_ENABLE:
					bound.items[tag].show()
				break
				case UIActiveIndicator.STATE_START_BLINK:
					bound.items[tag].blinkStart()
				break
				case UIActiveIndicator.STATE_STOP_BLINK:
					bound.items[tag].blinkStop()
				break
				case UIActiveIndicator.STATE_BLINK:
					bound.items[tag].blink(typeof arguments[2] == "number" ? arguments[2] : 5)
				break
				case UIActiveIndicator.STATE_START_ANIMATION:
					bound.items[tag].startAnimation()
				break
				case UIActiveIndicator.STATE_STOP_ANIMATION:
					bound.items[tag].stopAnimation()
				break
				case UIActiveIndicator.STATE_DISABLE:
				default:
					bound.items[tag].hide()
				break
			} 
		}
	}
}