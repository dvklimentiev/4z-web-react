
import UIGridCellView from "./UIGridCellView.js"
import './main.scss'

export default class UIGridMainCellView extends UIGridCellView {
    constructor(options) {
      super()
      
      let bundle = this
      bundle.element = new Element()
  
      function Element() {
        let element = document.createElement('th')
        element.classList.add('grid-table--header-cell')
        element.classList.add('__main')
        let wrap = document.createElement('div')
        wrap.classList.add('item-cell')
  
        element.appendChild(wrap)
        element.append = function (el) {
          return wrap.appendChild(el)
        }
        element.clear = function () {
          Array.from(wrap.childNodes).map((item) => item.remove())
        }
        element.val = function (_html) {
          if (_html === undefined) return wrap.innerText
          else wrap.innerText = _html
        }
        return element
      }
    }
}