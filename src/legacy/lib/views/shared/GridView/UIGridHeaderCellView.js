import UIGridCellView from "./UIGridCellView"
import UIIconGridColumnSort from './UIIconGridColumnSort.js'

import './main.scss'

export default class UIGridHeaderCellView extends UIGridCellView {
    constructor(options) {
      super()
      let bundle = this
      bundle.data = {
        name: options instanceof Object && typeof options.name === 'string' ? options.name : undefined,
        id: options instanceof Object && typeof options.id === 'string' ? options.id : undefined,
        sortable: options instanceof Object && typeof options.sortable === 'boolean' ? options.sortable : false,
        caption: options instanceof Object && typeof options.caption === 'string' ? options.caption : undefined,
        value: options instanceof Object && typeof options.value === 'string' ? options.value : 'none',
        index: options instanceof Object && typeof options.index === 'number' ? options.index : undefined,
      }
      bundle.element = new Element()
  
      function Element() {
        let element = document.createElement('th')
        element.classList.add('grid-table--header-cell')
        let _lock = false
  
        let caption = document.createElement('div')
        caption.classList.add('header-cell--caption')
        //configure
        if (bundle.data.sortable) {
          caption.classList.add('__sorted')
          caption.addEventListener('click', function (e) {
            if (!_lock) element.nextMode()
          })
        }
  
        let title = document.createElement('span')
        title.classList.add('caption__title')
        //configure
        title.innerHTML = bundle.data.caption
  
        let sortIcon = new UIIconGridColumnSort()
  
        caption.appendChild(title)
        caption.appendChild(sortIcon.element)
  
        element.appendChild(caption)
  
        element.nextMode = function () {
          bundle.data.value = sortIcon.next()
          bundle.emit('change', bundle.data)
        }
        element.reset = function () {
          sortIcon.reset()
        }
        element.value = function () {
          return bundle.data.value
        }
        element.setMode = function (mode) {
          sortIcon.mode = mode
        }
        return element
      }
    }
    reset() {
      this.element.reset()
    }
    get value() {
      return this.element.value()
    }
    set value(a) {
      return
    }
}