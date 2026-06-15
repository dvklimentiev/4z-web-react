
import UIView from "UIKit/View"
import './main.scss'

export default class UIGridCellView extends UIView {
    constructor() {
      super()
      let bundle = this
      bundle.element = new Element()
      bundle.onchange = (e) => {
        return true
      }
      bundle.onselect = (e) => {
        return true
      }
  
      function Element() {
        let element = document.createElement('td')
        let wrap = document.createElement('div')
        wrap.classList.add('item-cell')
  
        element.appendChild(wrap)
        element.append = function (el) {
          return wrap.appendChild(el)
        }
        element.clear = function () {
          Array.from(wrap.childNodes).map((item) => item.remove())
        }
        element.val = function (a) {
          if (a === undefined) return wrap.innerText
          else wrap.innerText = a
        }
        return element
      }
    }
    get value() {
      let a = this.element.val()
      if (typeof a === 'string' && a !== '') {
        return !isNaN(Number(a)) ? Number(a) : a
      } else return a
    }
    set value(a) {
      this.element.val(a)
    }
}