import UIView from "UIKit/View"
import UIChartMenuListSection from "./UIChartMenuListSection.js"
import './menu.scss'

export default class UIChartMenuListHolder extends UIView {
  constructor() {
    super()
    
    let bound = this
    bound.element = new ElementForm()
  
    function ElementForm() {
      let element = document.createElement("div")
      element.classList.add("menu-list--holder")
      let list = document.createElement("div")
      list.classList.add("list--menu-nodes")
      element.appendChild(list)

      element.append = node => {
        list.appendChild(node)
      }
      return element
    }
  }

  addSection(caption) {
    let bound = this
    let section = new UIChartMenuListSection(caption)
    bound.element.append(section.element)
    return section
  }
}