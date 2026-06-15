import UIGridCellView from "./UIGridCellView"
import './main.scss'

export default class UIGridInputCellView extends UIGridCellView {
    constructor() {
      super()
      
      let bound = this
      bound.element = new Element()
  
      function Element() {
        let element = document.createElement('td')
        let wrap = document.createElement('div')
        wrap.classList.add('item-cell')
        let input = document.createElement('input')
  
        wrap.appendChild(input)
        element.appendChild(wrap)
  
        element.clear = function () {
          input.value = ''
        }
        element.val = function (a) {
          if (a === undefined) return input.value
          else input.value = a
        }
        return element
      }
    }
  }