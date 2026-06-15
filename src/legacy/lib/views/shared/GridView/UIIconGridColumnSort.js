import UIView from "UIKit/View"
import './main.scss'

export default class UIIconGridColumnSort extends UIView {
    constructor() {
      super()
      
      let bundle = this
      bundle.current = 0
      bundle.modes = ['none', 'down', 'up']
      bundle.element = new Element()
  
      function Element() {
        let element = document.createElement('div')
        element.classList.add('caption__icon-sort')
        element.reset = function () {
          element.classList.remove('arrow--up')
          element.classList.remove('arrow--down')
          element.classList.remove('__active')
        }
        element.up = function () {
          element.classList.remove('arrow--down')
          element.classList.add('arrow--up')
          element.classList.add('__active')
        }
        element.down = function () {
          element.classList.remove('arrow--up')
          element.classList.add('arrow--down')
          element.classList.add('__active')
        }
        element.setMode = (mode) => {
          switch (mode) {
            case 'up':
              bundle.element.up()
              break
            case 'down':
              bundle.element.down()
              break
            case 'none':
            default:
              bundle.element.reset()
              break
          }
        }
        return element
      }
    }
    next() {
      let bundle = this
      if (bundle.modes.length && bundle.current < bundle.modes.length - 1) bundle.mode = bundle.current + 1
      else bundle.mode = 0
      return bundle.mode
    }
    get mode() {
      let bundle = this
      return bundle.modes[bundle.current]
    }
    set mode(val) {
      let bundle = this
      if (typeof val == 'number') {
        bundle.current = bundle.modes.length && val < bundle.modes.length ? val : 0
      } else if (typeof val == 'string') {
        bundle.current = val in bundle.modes ? bundle.modes.indexOf(val) : 0
      }
      bundle.element.setMode(bundle.mode)
    }
    reset() {
      let bundle = this
      bundle.mode = 0
      return bundle.mode
    }
  }