import UIView from "UIKit/View"
import './main.scss'

export default class UIInputPickerView extends UIView {
    constructor(attr) {
      super()
        
      let bound = this
      bound.onpick = (e) => {
        return true
      }
  
      bound.default_value = null
      bound.element = new Element()
  
      function Element(attr) {
        let element = document.createElement('div')
        element.classList.add('gwf_input-select')
        element.onToggle = function (e) {
          bound.emit('pick', { target: bound })
        }
        let container = document.createElement('div')
        container.classList.add('gwf_input-select--container')
  
        let inputContainer = document.createElement('div')
        inputContainer.classList.add('gwf_input-select--input-container')
  
        let input = document.createElement('input')
        input.setAttribute('type', 'hidden')
        input.setAttribute('name', attr && typeof attr.name == 'string' ? attr.name : '')
        input.classList.add('gwf_input-select--input')
  
        let inputCaption = document.createElement('input')
        inputCaption.setAttribute('readonly', 'readonly')
        inputCaption.setAttribute('name', attr && typeof attr.name == 'string' ? attr.name + '--caption' : '')
        inputCaption.classList.add('gwf_input-select--input-caption')
  
        let button = document.createElement('div')
        button.classList.add('gwf_input-select--button')
  
        inputContainer.appendChild(input)
        inputContainer.appendChild(inputCaption)
  
        container.appendChild(inputContainer)
        container.appendChild(button)
  
        element.appendChild(container)
        element.setCaption = function (_text) {
          inputCaption.value = _text
        }
        element.getValue = function () {
          return input.value
        }
        element.setValue = function (val) {
          input.value = typeof val !== 'undefined' ? val : ''
        }
        element.getCaption = function (val) {
          return inputCaption.value
        }
        element.setCaption = function (val) {
          inputCaption.value = typeof val !== 'undefined' ? val : ''
        }
        button.addEventListener('click', (e) => {
          if (typeof element.onToggle === 'function') element.onToggle(e)
        })
        return element
      }
  
      if (attr instanceof Object) {
        if ('default_value' in attr) bound.default_value = attr.default_value
      }
      bound.clear()
    }
    get value() {
      let _bound = this
      return _bound.element.getValue()
    }
    get caption() {
      let _bound = this
      return _bound.element.getCaption()
    }
    set value(val) {
      let bound = this
      switch (typeof val) {
        case 'object':
          let _val = val !== null && typeof val.value !== 'undefined' ? val.value : null
          let _caption = val !== null && typeof val.caption !== 'undefined' ? val.caption : _val !== null ? _val : ''
          bound.element.setValue(_val)
          bound.element.setCaption(_caption)
          break
        case 'bigint':
        case 'number':
        case 'string':
          bound.element.setValue(val)
          bound.element.setCaption(val)
          break
        case 'boolean':
          bound.element.setValue(Number(val))
          bound.element.setCaption(Number(val))
          break
        default:
          break
      }
      bound.emit('change', val)
    }
    clear() {
      let _bound = this
      if (_bound.default_value !== null) _bound.data = _bound.default_value
    }
}