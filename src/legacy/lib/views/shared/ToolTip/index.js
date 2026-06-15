import UIView from 'UIKit/View'
import Preferences from 'Lib/preferences'
import './main.scss'

export default class UIPopupMenu extends UIView {
  constructor() {
    super()
    let bundle = this
    bundle.element = null
    bundle.target = null

    bundle.create = function (text) {
      let _bound = this
      _bound.element = new ElementMenu(text)
      return _bound
    }
    bundle.remove = function () {
      document.body.removeChild(document.getElementById('tooltip'))
    }
    bundle.show = function (e, val) {
      let _bound = this
      _bound.target = e.target
      this.element.firstChild.textContent = val
      document.body.appendChild(this.element)
      _bound.element.setPosition(e)
      _bound.element.show()
      return _bound
    }

    bundle.hide = () => {
      this.element.hide()
    }

    function ElementMenu(text) {
      let element = document.createElement('div')
      element.id = 'tooltip'
      const span = document.createElement('span')
      span.textContent = text
      element.appendChild(span)

      element.classList.add('tooltipc')
      element.classList.add('__enabled')

      element.setPosition = function (e) {
        this._clearPosition()

        this.style.top = e.clientY - 70 + 'px'
        this.style.left = e.clientX + 10 + 'px'
        element.show()
      }

      element._clearPosition = function () {
        this.style.top = ''
        this.style.bottom = ''
        this.style.left = ''
        this.style.right = ''
      }
      element.show = function () {
        this.classList.add('__enabled')
      }
      element.hide = function () {
        this.classList.remove('__enabled')
      }
      element.toggle = function () {
        this.classList.toggle('__enabled')
      }
      element.addEventListener('mouseenter', function (e) {
        element.focus()
      })
      return element
    }
  }
}
