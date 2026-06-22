import UIView from 'UIKit/View'
import "./main.scss"

export default class UIStatusBar extends UIView {
    constructor() {
      super()  
      let bundle = this
      bundle.items=[]

      bundle.element = createElement()
      
        function createElement(){
            let element = document.createElement('div')
            element.classList.add('schematic-status--bar')
            return element
          }
    }
    addSubView(v) {
      this.items.push(v)
      return super.addSubView(v)
    }
    publish(section, value, delay) {
      let bundle = this
      if (section in this.items) {
        bundle.items[section].show(value, delay)
      }
    }
  }