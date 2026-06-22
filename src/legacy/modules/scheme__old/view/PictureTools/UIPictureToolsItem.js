import UIView from "UIKit/View"
import './tools.scss'

export default class UIPictureToolsItem extends UIView {
  constructor(settings) {
    super()
    
    let bound = this

    bound.element = new ElementForm()

    function ElementForm() {
      let element = document.createElement("div")
      element.classList.add("picture-tools--item")
      return element
    }
  }

  configure(settings) {
    return
  }
}