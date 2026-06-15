import UIView from "UIKit/View"
import Preferences from 'Lib/preferences'
import './main.scss'

export default class UIDropdownMenuButton extends UIView {
    constructor(data) {
      super()
      let bundle = this
      bundle.enable = false
      bundle.currentData = null
      bundle.items = []
      bundle.current = null
      bundle.dataSource = null
  
      if (data instanceof Object) {
        bundle.dataSource = data
        bundle.current = bundle.dataSource[0] ? bundle.dataSource[0] : null
      }
  
     
      bundle.on('select', function (e) {
        bundle.current = e
        bundle.element.setData(e)
        if (typeof bundle.onselect === 'function') bundle.onselect(e)
      })

      function ElementDropdown() {
        let element = document.createElement('div')
        element.classList.add('gwf_dropdown')
        element.onToggle = function (e) {
          /* ... */
        }
        let container = document.createElement('div')
        container.classList.add('gwf_dropdown-container')
  
        let toggle = document.createElement('div')
        toggle.classList.add('gwf_dropdown-toggle')
  
        let button = document.createElement('div')
        button.classList.add('gwf_dropdown-button')
  
        let buttonContainer = document.createElement('div')
        buttonContainer.classList.add('gwf_dropdown-button-container')
  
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
        button.addEventListener('click', (e) => {
          if (bundle.enable === false) return
          bundle.emit('select', {
            index: bundle.currentData.index,
            caption: bundle.currentData.caption,
            name: bundle.currentData.name,
            target: e.target,
          })
        })
        element.loading = function (e) {
          if (e) {
            button.classList.add('loading')
            element.enabled(false)
          } else {
            button.classList.remove('loading')
            element.enabled(true)
          }
        }
        toggle.addEventListener('click', (e) => {
          if (typeof element.onToggle === 'function') element.onToggle(e)
        })
  
        return element
      }
      function ElementDropdownMenu() {
        let bundle = document.createElement('div')
        bundle.classList.add('gwf_dropdown-list')
        let _feed = document.createElement('div')
        _feed.classList.add('__menu--feed')
  
        bundle.appendChild(_feed)
        let _list = document.createElement('div')
        _list.classList.add('__menu--list')
        _feed.appendChild(_list)
  
        bundle.append = function (item) {
          return _list.appendChild(item)
        }
        bundle.show = function () {
          bundle.classList.add('__enabled')
        }
        bundle.hide = function () {
          bundle.classList.remove('__enabled')
        }
        bundle.visible = function () {
          return bundle.classList.contains('__enabled')
        }
        bundle.insert = function (_data) {
          let bundle = this
          let _item = new ElementMenuItem(_data)
          bundle.append(_item)
          _item.addEventListener('click', function (e) {
            if (_item.enable) {
              bundle.emit('select', { index: _data.index, caption: _data.caption, name: _data.name, target: e.target })
              bundle.hide()
            }
          })
          return _item
        }
        return bundle
      }

      function ElementMenuItem(data) {
        let element = document.createElement('div')
        element.enable = true
        element.name = null
        element.caption = null
        element.type = null
  
        element.classList.add('__menu-item')
        let _feed = document.createElement('div')
        _feed.classList.add('__menu-item--feed')
  
        element.appendChild(_feed)
        let _cell01 = document.createElement('div')
        _cell01.classList.add('__menu-item--cell')
        _feed.appendChild(_cell01)
  
        element.setData = function (_data) {
          this.setCaption(_data.caption)
          this.enabled(_data.enabled)
          element.name = _data.name
          element.type = _data.type
          element.index = _data.index
        }
        element.setCaption = function (t) {
          element.caption = t
          _cell01.innerHTML = t
        }
        element.enabled = function (e) {
          let _enable = typeof e === 'boolean' ? e : e === undefined ? true : false
          if (_enable) element.classList.remove('__disabled')
          else element.classList.add('__disabled')
          element.enable = _enable
        }
        if (data) element.setData(data)
        return element
      }
      function ElementMenuSeparator() {
        let element = document.createElement('div')
        element.classList.add('__dropdown-item--selector')
  
        let _feed = document.createElement('div')
        _feed.classList.add('__dropdown-item--hr')
        element.appendChild(_feed)
        return element
      }
      bundle.createMenu = function (items) {
        let bundle = this
        let element = new ElementDropdownMenu()
        for (let _index in items) {
          let _item = items[_index]
          switch (_item.type) {
            case 'selector':
              element.append(new ElementMenuSeparator())
              break
            case 'item':
              let _menuItem = element.insert({
                index: _item.index,
                name: _item.name,
                caption: _item.caption[Preferences.G_LOC],
                enabled: _item.enabled,
                type: _item.type,
              })
  
              bundle.items.push(_menuItem)
              break
            default:
              break
          }
        }
        return element
      }
      function _handleOnClick(e) {
        if (
          bundle.element.compareDocumentPosition(e.target) !== 0 &&
          bundle.element.compareDocumentPosition(e.target) !== 20
        ) {
          bundle.menu.hide()
        }
      }
  
      bundle.element = new ElementDropdown()
      bundle.menu = bundle.createMenu(bundle.dataSource)
      bundle.element.appendChild(bundle.menu)
      bundle.element.onToggle = (e) => {
        bundle.toggleMenu(e)
      }
  
      document.body.addEventListener('click', _handleOnClick)
      document.body.addEventListener('contextmenu', _handleOnClick)
  
      if (bundle.current != null)
        bundle.element.setData({
          index: bundle.current.index,
          name: bundle.current.name,
          caption: bundle.current.caption[Preferences.G_LOC],
          enabled: bundle.current.enabled,
        })
    }
  
    toggleMenu(e) {
      if (this.menu.visible()) {
        this.menu.hide()
      } else this.menu.show()
    }
    loading(state) {
      this.element.loading(state)
    }
    selectAtIndex(index) {
      let bound = this
      if (bound.items[index] && bound.items[index].type == 'item') {
        bound.current = bound.items[index]
        if (bound.current != null)
          bound.element.setData({
            index: bound.current.index,
            name: bound.current.name,
            caption: bound.current.caption,
            enabled: bound.current.enable,
          })
      }
    }
    select(name) {
      let bound = this
      Object.keys(bound.dataSource).forEach((key, index) => {
        let item = bound.dataSource[key]
        if (item.name == name) bound.selectAtIndex(index)
      })
    }
    getItem(name) {
      let bound = this
      let res = null
      Object.keys(bound.dataSource).forEach((key, index) => {
        let item = bound.dataSource[key]
        if (item.name == name) {
          res = bound.items[index]
        }
      })
      return res
    }
  }
  