import UIView from "UIKit/View"
import UIAccordionSectionView from "./UIAccordionSectionView.js"
import { v4 as UUID } from 'uuid'
import './main.scss'

export default class UIAccordionView extends UIView {
    constructor(tag=null) {
      super()
      this.element = Element()
      this.sections = []
      this.tag = tag ?? UUID()
      function Element() {
        let element = document.createElement('div')
        element.classList.add('gwf_ac-table')
        return element
      }
    }
    addSection(options) {
      let section = new UIAccordionSectionView(options)
      this.element.appendChild(section.element)
      this.sections.push(section)
      return section
    }
    getSection(id) {
      return id in this.sections ? this.sections[id] : null
    }
    clear() {
      this.element.clear()
    }
  }