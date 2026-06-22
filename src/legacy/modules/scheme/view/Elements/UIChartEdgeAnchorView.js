import UIView from "UIKit/View"
import './anchor.scss'

export default class UIChartEdgeAnchorView extends UIView {
  constructor (direction) {
    super()
    let bundle = this
    bundle.direction = direction

    bundle.element = createElement.apply(bundle)

    function createElement() {
      let bundle = this  
      let element = document.createElement("div")
      element.classList.add("holder-anchor")
      element.classList.add("_position--" + bundle.direction)
      return element
    }
    
    bundle.element.addEventListener('click', event => {
        console.log('click anchor', event)
    })
  }
}