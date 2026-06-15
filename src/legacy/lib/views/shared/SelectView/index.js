import UIView from 'UIKit/View'
import Preferences from 'Lib/preferences'

import './main.scss'

export default class UISelectView extends UIView {
    constructor(items) {
      super()
      let bundle = this
      bundle.items = []
      bundle.dataSource = items
      bundle.current = items instanceof Object ? items[0] : null
      bundle.onchange = function () {
        /** ... */
      }
      bundle.on('change', function (e) {
        bundle.current = e
        bundle.element.setData(e)
        if (typeof bundle.onchange === 'function') bundle.onchange(e)
      })
      function ElementSelect() {
        let element = document.createElement('div')
        element.classList.add('gwf_select')
        element.onToggle = function (e) {
          /* ... */
        }
        let container = document.createElement('div')
        container.classList.add('gwf_select-container')
  
        let toggle = document.createElement('div')
        toggle.classList.add('gwf_select-toggle')
  
        let button = document.createElement('div')
        button.classList.add('gwf_select-button')
  
        let buttonContainer = document.createElement('div')
        buttonContainer.classList.add('gwf_select-button-container')
  
        button.appendChild(buttonContainer)
        container.appendChild(button)
        container.appendChild(toggle)
  
        element.appendChild(container)
        element.setCaption = function (_text) {
          buttonContainer.innerHTML = _text
        }
        element.enabled = function (e) {
          bundle.enable = typeof e === 'boolean' ? e : e === undefined ? true : false
          if (bundle.enable) button.classList.remove('__disabled')
          else button.classList.add('__disabled')
        }
        element.setData = function (_data) {
          if (_data == null) return
          bundle.currentData = _data
          element.setCaption(_data.caption)
          element.enabled(_data.enabled)
        }
        toggle.addEventListener('click', (e) => {
          if (typeof element.onToggle === 'function') element.onToggle(e)
        })
  
        return element
      }
      function ElementSelectMenu() {
        let _element = document.createElement('div')
        _element.classList.add('gwf_select-list')
        let _feed = document.createElement('div')
        _feed.classList.add('__menu--feed')
  
        _element.appendChild(_feed)
        let _list = document.createElement('div')
        _list.classList.add('__menu--list')
        _feed.appendChild(_list)
  
        _element.append = function (item) {
          return _list.appendChild(item)
        }
        _element.show = function () {
          _element.classList.add('__enabled')
        }
        _element.hide = function () {
          _element.classList.remove('__enabled')
        }
        _element.visible = function () {
          return _element.classList.contains('__enabled')
        }
        _element.insert = function (_data) {
          let _item = new ElementMenuItem(_data)
          _element.append(_item)
          _item.addEventListener('click', function (e) {
            if (_item.enable) {
              bundle.emit('change', { value: _data.value, caption: _data.caption, target: e.target })
              _element.hide()
            }
          })
          return _item
        }
        return _element
      }
      function ElementMenuItem(data) {
        let bundle = document.createElement('div')
        bundle.index = null
        bundle.enable = true
  
        bundle.classList.add('__menu-item')
        let _feed = document.createElement('div')
        _feed.classList.add('__menu-item--feed')
  
        bundle.appendChild(_feed)
        let _cell01 = document.createElement('div')
        _cell01.classList.add('__menu-item--cell')
        _feed.appendChild(_cell01)
  
        bundle.setData = function (_data) {
          this.setCaption(_data.caption)
          this.enabled(_data.enabled)
        }
        bundle.setCaption = function (t) {
          _cell01.innerHTML = t
        }
        bundle.enabled = function (e) {
          this.enable = typeof e === 'boolean' ? e : e === undefined ? true : false
          if (this.enable) bundle.classList.remove('__disabled')
          else bundle.classList.add('__disabled')
        }
        if (data) bundle.setData(data)
        return bundle
      }
      bundle.createList = function (items) {
        let bundle = this
        let element = new ElementSelectMenu()
        Object.keys(bundle.dataSource)
          .sort()
          .forEach((_val) => {
            let _item = bundle.dataSource[_val]
            let _menuItem = element.insert({
              value: _val,
              caption: _item.caption[Preferences.G_LOC],
              enabled: _item.enabled,
            })
            bundle.items.push(_menuItem)
          })
        return element
      }
      bundle.element = new ElementSelect()
      bundle.menu = bundle.createList(items)
      bundle.element.appendChild(bundle.menu)
      bundle.element.onToggle = (e) => {
        bundle.toggleMenu(e)
      }
  
      document.body.addEventListener('click', _handleOnClick)
      document.body.addEventListener('contextmenu', _handleOnClick)
  
      function _handleOnClick(e) {
        //_target.target !== e.target
        if (
          bundle.element.compareDocumentPosition(e.target) !== 0 &&
          bundle.element.compareDocumentPosition(e.target) !== 20
        ) {
          bundle.menu.hide()
        }
      }
      if (bundle.current != null)
        bundle.element.setData({
          caption: bundle.current.caption[Preferences.G_LOC],
          enabled: bundle.current.enabled,
        })
    }
    toggleMenu(e) {
      if (this.menu.visible()) {
        this.menu.hide()
      } else this.menu.show()
    }
    get value() {
      let bundle = this
      return bundle.current.value
    }
    set value(val) {
      let bundle = this
      if (bundle.dataSource[val] instanceof Object) {
        let _data = bundle.dataSource[val]
        bundle.emit('change', {
          value: val,
          caption: _data.caption[Preferences.G_LOC],
        })
      }
    }
}