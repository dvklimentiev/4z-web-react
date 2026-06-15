import UIGridCellView from "./UIGridCellView"
import UIInputPickerView from "UIKit/InputPickerView/UIInputPickerView.js"
import './main.scss'

export default class UIGridInputPickCellView extends UIGridCellView {
    constructor() {
      super()

      let bundle = this
      bundle.element = new Element()
  
      function Element() {
        let element = document.createElement('td')
        let wrap = document.createElement('div')
        wrap.classList.add('item-cell')
        let input = new UIInputPickerView()
  
        wrap.appendChild(input.element)
        element.appendChild(wrap)
  
        element.clear = function () {
          input.clear()
        }
        element.val = function (a) {
          if (a === undefined) return input.value
          else input.value = a
        }
        input.on('pick', (e) => {
          bundle.emit('pick', e)
        })
        input.on('change', (e) => {
          bundle.emit('change', e)
        })
        //input.on("focus", e=>{
        //	bundle.emit("select", e)
        //})
        return element
      }
    }
}