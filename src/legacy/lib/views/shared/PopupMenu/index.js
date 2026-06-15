import UIView from 'UIKit/View'
import Preferences from 'Lib/preferences'

export default class UIPopupMenu extends UIView {
    constructor() {
      super()
      let bundle = this
      bundle.items = []
      bundle.element = null
      bundle.target = null
  
      bundle.enabled = function (arr) {
        this.items.forEach((_item, i, _arr) => _item.enabled(Boolean(~arr.indexOf(i))))
      }
      bundle.create = function (items) {
        let _bound = this
        _bound.element = new ElementMenu()
        for (let _index in items) {
          let _item = items[_index]
          switch (_item.type) {
            case 'selector':
              bundle.element.append(new ElementSelector())
              break
            case 'item':
              _bound.insert({ index: _item.index, name: _item.name,  caption: _item.caption[Preferences.G_LOC], enable: _item.enable })
              break
            default:
              break
          }
        }
        return _bound
      }
      bundle.cancel = function () {
        this.remove()
        //bundle.emit("select", {index: -1, target: this.target})
      }
      bundle.remove = function () {
        let _bound = this
        if (_bound.element instanceof HTMLDivElement && _bound.element.parentNode instanceof HTMLElement) {
          _bound.element.remove()
          _bound.target = null
        }
        return _bound
      }
      bundle.show = function (e) {
        let _bound = this
        if (_bound.element instanceof HTMLDivElement) {
          _bound.target = e.target
          document.body.appendChild(this.element)
          _bound.element.setPosition(e)
        }
        return _bound
      }
      bundle.changeItem = function (item) {
        let _bound = this
        let _item = new ElementListItem(item)
        const element = this.items[item.index]
        _item.addEventListener('click', function (e) {
          if (this.enable) {
            bundle.emit('select', {
              index: item.index,
              name: item.name,
              target: e.target,
            })
            _bound.remove()
          }
        })
        
        this.items[item.index] = _item
        element.parentNode.insertBefore(_item, element)
        element.remove()
      }
      bundle.insert = function (item) {
        let _bound = this
        let _item = new ElementListItem(item)
        bundle.element.append(_item)
        _item.addEventListener('click', function (e) {
          if (this.enable) {
            bundle.emit('select', { index: item.index, name: item.name, target: e.target })
            _bound.remove()
          }
        })
  
        bundle.items.push(_item)
  
        return _item
      }
      function ElementMenu() {
        let element = document.createElement('div')
        element.classList.add('gfw__popup-menu')
        element.classList.add('__enabled')
  
        let _feed = document.createElement('div')
        _feed.classList.add('__menu--feed')
  
        element.appendChild(_feed)
        let _list = document.createElement('div')
        _list.classList.add('__menu--list')
        _feed.appendChild(_list)
  
        element.append = function (item) {
          return _list.appendChild(item)
        }
        element.setPosition = function (e) {
          this._clearPosition()
  
          let wW = document.documentElement.clientWidth
          let wH = document.documentElement.clientHeight
          let _style = window.getComputedStyle(this)
  
          if (wH - e.clientY < this.offsetHeight) {
            this.style.top = e.clientY - this.offsetHeight + 'px'
          } else {
            this.style.top = e.clientY + 'px'
          }
          if (wW - e.clientX < this.offsetWidth) {
            this.style.left = e.clientX - this.offsetWidth + 'px'
          } else {
            this.style.left = e.clientX + 'px'
          }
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
      function ElementListItem(data) {
        let element = document.createElement('div')
        element.enable = true
  
        element.classList.add('__list-item')
        let _feed = document.createElement('div')
        _feed.classList.add('__list-item--feed')
  
        element.appendChild(_feed)
        let _cell01 = document.createElement('div')
        _cell01.classList.add('__list-item--cell')
        _feed.appendChild(_cell01)
  
        element.setData = function (_data) {
          this.setCaption(_data.caption)
          this.enabled(_data.enable)
        }
        element.setCaption = function (t) {
          _cell01.innerHTML = t
        }
        element.enabled = function (e) {
          this.enable = typeof e === 'boolean' ? e : e === undefined ? true : false
          if (this.enable) element.classList.remove('__disabled')
          else element.classList.add('__disabled')
        }
        if (data) element.setData(data)
        return element
      }
      function ElementSelector() {
        let element = document.createElement('div')
        element.classList.add('__list-item--selector')
  
        let _feed = document.createElement('div')
        _feed.classList.add('__list-item--hr')
        element.appendChild(_feed)
  
        return element
      }
  
      document.body.addEventListener('click', _handleOnMouseClick)
      document.body.addEventListener('keyup', _hendleKeyUp)
      document.body.addEventListener('contextmenu', _handleOnMouseClick)
  
      function _hendleKeyUp(e) {
        if (e.keyCode === 27) {
          bundle.cancel()
        }
      }
      function _handleOnMouseClick(e) {
        if (
          bundle.target !== e.target &&
          bundle.element.compareDocumentPosition(e.target) !== 0 &&
          bundle.element.compareDocumentPosition(e.target) !== 20
        ) {
          bundle.cancel()
        }
      }
    }
  }