import { GMain } from '@/helpers/ui/index.js'
import EventEmitter from '@/lib/dispatcher/EventEmitter.js'
import UIText from 'UIKit/Text'
import Preferences from 'Lib/preferences'
import './main.scss'

export default class UISwitch {
    static Checkbox(a) {
      var node = document.createElement('input')
      node.classList.add('__editable-field')
      a.type = 'checkbox'
      node.setNodeAttributes = function (a) {
        GMain.setAttributes(this, a)
      }
      return node
    }
    static nodeSelect() {
      var node = document.createElement('select')
      node.classList.add('__editable-field')
      node.setNodeAttributes = function (a) {
        GMain.setAttributes(this, a)
      }
      node.setValue = function (value) {
        node.value = value
        return node
      }
      node.getValue = function () {
        return node.value
      }
      node.setData = function (data) {
        if (data == undefined || data == null) return
        node.innerHTML = ''
        let _Groups = {}
  
        for (var key in data) {
          let _item = data[key]
          if (_item.element !== 'optgroup') {
            let _opt = nodeOption({ caption: _item.name[Preferences.G_LOC], value: key })
            if (typeof _item.group === 'string') {
              if (_Groups[_item.group] instanceof HTMLOptGroupElement) _Groups[_item.group].appendChild(_opt)
              else if (data[_item.group] instanceof Object && data[_item.group].element === 'optgroup') {
                _Groups[_item.group] = node.appendChild(nodeOptGroup(data[_item.group]))
                _Groups[_item.group].appendChild(_opt)
              }
            } else {
              node.appendChild(_opt)
            }
          }
        }
        return node
      }
      function nodeOptGroup(gr) {
        let _grp = document.createElement('optgroup')
        _grp.label = gr.label[Preferences.G_LOC]
        return _grp
      }
      function nodeOption(a) {
        let opt = document.createElement('option')
        opt.innerHTML = a.caption
        opt.value = a.value
        return opt
      }
      return node
    }
    static Select(a) {
      var node = UISwitch.nodeSelect()
      node.setNodeAttributes(a)
      node.disable = function (e) {
        if (e === undefined) e = true
        if (e) this.setAttribute('disabled', 'disabled')
        else this.removeAttribute('disabled')
        return node
      }
      return node
    }
    static imageSelect(a) {
      let UI_Evenst = new EventEmitter()
      let _regColor = /\#([0-9a-f]{6})/i
      let _regImg = /\.(gif|jpg|jpeg|tiff|png)$/i
      let _regType = /^(image|color)$/i
      const defaultColor = '#ffffff'
  
      let _attr =
        a instanceof Object
          ? {
              type: typeof a.type === 'string' && a.type.match(_regType) ? a.type : 'image',
              width: typeof a.width === 'number' ? a.width : null,
              height: typeof a.height === 'number' ? a.height : null,
            }
          : {}
  
      let _data = {}
  
      let bundle = document.createElement('div')
  
      bundle.on = function (event, listener) {
        UI_Evenst.on(event, listener)
      }
  
      bundle.on('select', _handleOptionSelect)
      bundle.classList.add('gfw__select-image')
  
      let _input = UIText.inputHidden({ name: a.name })
  
      let _field = document.createElement('div')
      _field.classList.add('gfw__select-image--field')
  
      let _fieldValue = document.createElement('div')
      _fieldValue.classList.add('gfw__select-image--field-value')
      _fieldValue.setValue = function (val) {
        if (_attr.type === 'image') {
          let _imgValue =
            _data[val] instanceof Object && typeof _data[val].src === 'string' && _data[val].src.match(_regImg)
              ? _data[val].src
              : ''
          this.style.background = 'url(' + _imgValue + ')'
        } else if (_attr.type === 'color' && val.match(_regColor)) this.style.background = val
        else {
          this.style.background = defaultColor
        }
      }
  
      _field.appendChild(_fieldValue)
      _field.addEventListener('click', _handleOptionSetEnabled)
  
      let _optionsSet = document.createElement('div')
      _optionsSet.classList.add('gfw__select-image--options-set')
      _optionsSet.enabled = function (a) {
        if (a === void 0) return Boolean(this.classList.contains('__enabled'))
        else if (a === true) this.classList.add('__enabled')
        else if (a === false) this.classList.remove('__enabled')
      }
      _optionsSet.show = function (e) {
        this.setPosition(e)
        this.enabled(true)
      }
      _optionsSet.hide = function () {
        this.enabled(false)
      }
      _optionsSet.setPosition = function (e) {
        let wH = document.documentElement.clientHeight
        let _style = window.getComputedStyle(this)
        let _elH = parseInt(_style.maxHeight, 10)
        if (wH - e.clientY < _elH) {
          this.style.top = -parseInt(_elH - _elH * 0.33) + 'px'
        } else {
          this.style.top = -3 + 'px'
        }
        if (_attr.width > 0) {
          this.style.left = _attr.width + 5 + 'px'
        }
      }
  
      let _options = document.createElement('div')
      _options.classList.add('gfw__select-image--options')
      _optionsSet.appendChild(_options)
  
      bundle.appendChild(_input)
      bundle.appendChild(_field)
      bundle.appendChild(_optionsSet)
  
      bundle.setStyle = function (attr) {
        if (attr.width) _field.style.width = attr.width + 'px'
        if (attr.height) _field.style.height = attr.height + 'px'
      }
  
      function _handleOptionSetEnabled(e) {
        if (_optionsSet.enabled()) _optionsSet.hide()
        else _optionsSet.show(e)
      }
  
      function _handleOptionSelect(e) {
        _optionsSet.enabled(false)
        bundle.setValue(e)
  
        _input.dispatchEvent(new Event('input'))
      }
  
      document.body.addEventListener('click', function (e) {
        if (
          _optionsSet.enabled() &&
          _optionsSet.compareDocumentPosition(e.target) !== 0 &&
          _optionsSet.compareDocumentPosition(e.target) !== 20 &&
          _field.compareDocumentPosition(e.target) !== 20
        )
          _optionsSet.enabled(false)
      })
  
      bundle.data = function (data) {
        if (data instanceof Object) {
          _data = data
          this.fill(_data)
          return this
        } else if (data === void 0) {
          return data
        } else {
          return this
        }
      }
  
      bundle.fill = function (data) {
        _options.clear()
        if (data instanceof Object) {
          Object.keys(data).forEach((key) => {
            let _opt = createOption(key, data[key])
            if (GMain.isElement(_opt)) _options.appendChild(_opt)
          })
        }
      }
  
      bundle.setValue = function (val) {
        if (typeof val === 'string' && (_attr.type === 'image' || (_attr.type === 'color' && val.match(_regColor)))) {
          _input.value = val
          _fieldValue.setValue(val)
        }
      }
  
      function createOption(value, attr) {
        let _bound = document.createElement('div')
        _bound.classList.add('gfw__select-image--opt')
        if (_attr.type === 'image') {
          let _imgValue =
            attr instanceof Object && typeof attr.src === 'string' && attr.src.match(_regImg) ? attr.src : ''
          _bound.style.background = 'url(' + _imgValue + ')'
        } else if (_attr.type === 'color' && value.match(_regColor)) _bound.style.background = value
        else {
          this.style.background = defaultColor
        }
        _bound.addEventListener('click', function (e) {
          UI_Evenst.emit('select', value)
        })
        _bound.title = attr.name[Preferences.G_LOC] ? attr.name[Preferences.G_LOC] : ''
        return _bound
      }
      bundle.setStyle(_attr)
  
      return bundle
    }
    static Switcher(a) {
      a.id = 'grv_switcher__' + GMain.uniqid()
      var bundle = document.createElement('div')
      bundle.classList.add('switcher')
  
      bundle.name = a.name
      bundle.chekbox = bundle.appendChild(this.Checkbox(a))
      bundle.chekbox.classList.add('switcher__input')
      bundle.chekbox.setNodeAttributes(a)
      bundle.chekbox.onchange = function (e) {
        bundle.value = Number(bundle.chekbox.checked)
        if (bundle.onchange !== undefined && typeof bundle.onchange == 'function') bundle.onchange(e)
      }
      bundle.value = Number(bundle.chekbox.checked)
      bundle.label = bundle.appendChild(UIText.Label())
      bundle.label.classList.add('switcher__toggle')
      bundle.label.setAttribute('for', a.id)
  
      bundle.getChecked = function () {
        return this.chekbox.checked
      }
      bundle.setChecked = function (b) {
        this.chekbox.checked = !!b
        return bundle
      }
      bundle.onChange = function () {
        this.chekbox.dispatchEvent(new Event('change'))
      }
      bundle.toggleChecked = function (b) {
        this.chekbox.checked = !this.chekbox.checked
        return bundle
      }
      bundle.disable = function (e) {
        if (e === undefined) e = true
        if (e) this.chekbox.setAttribute('disabled', 'disabled')
        else this.chekbox.removeAttribute('disabled')
        return bundle
      }
      bundle.hide = function () {
        this.style.display = 'none'
        return this
      }
      bundle.show = function () {
        this.style.display = 'block'
        return this
      }
      return bundle
    }
    static TabSwitcher(data){
      let node = document.createElement('div')
      node.classList.add('gwf_tab-switcher')
      let wrapNode = document.createElement('div')
      wrapNode.classList.add('gwf_tab-switcher--wrap')
  
      node.appendChild(wrapNode)
  
      node.items = []
      node.index = -1
      node.onselect = () => {}
      node.select = (i) => {
        let it = node.items[i] || null
        if (it) {
          node.clear()
          node.index = i
          it.select()
        }
      }
      node.clear = () => {
        node.items.forEach((item) => item.unselect())
      }
      node.add = (i, it) => {
        let item = UISwitch.TabItem(it)
        item.addEventListener('click', (e) => {
          node.select(i)
          if (typeof node.onselect == 'function') node.onselect(i)
        })
        node.items.push(wrapNode.appendChild(item))
      }
      node.setData = (data) => {
        if (node.items instanceof Array && node.items.length) node.items.forEach((it) => it.remove)
        data.forEach((it, index) => {
          node.add(index, it)
        })
      }
  
      if (data instanceof Array && data.length) node.setData(data)
      return node
    }
    static TabItem (it) {
      let node = document.createElement('button')
      node.type = 'button'
      node.classList.add('gwf_tab-switcher--item')
      node.innerHTML = it
  
      node.select = () => {
        node.classList.add('__selected')
      }
      node.unselect = () => {
        node.classList.remove('__selected')
      }
      return node
    }
}

