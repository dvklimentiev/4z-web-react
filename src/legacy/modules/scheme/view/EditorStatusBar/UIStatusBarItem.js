import UIView from 'UIKit/View'
import "./main.scss"

export default class UIStatusBarItem extends UIView {
    constructor(name) {
      super()  
      let bundle = this
      bundle.element = createElement(name)
      
        function createElement(caption){
            let element = document.createElement('div')
            element.classList.add('status-bar--item')
            let label = document.createElement('label')
            element.appendChild(label) 
            let span = document.createElement('span')
            element.appendChild(span) 
            
            label.innerHTML = caption
            return element
          }
    }
    show(value, delay) {
      let bundle = this
      let span = bundle.element.querySelector('span') 
      span.innerHTML = value 
      if (typeof delay == "number" && delay > 0) setTimeout(()=>bundle.clear(), delay)
    }
    clear() {
      let span = this.element.querySelector('span') 
      span.innerHTML = "" 
    }
    get width() {
      return parseInt(this.element.style.width)
    }
    set width(val) {
      this.element.style.width = parseInt(val) + 'px'  
    } 
  }