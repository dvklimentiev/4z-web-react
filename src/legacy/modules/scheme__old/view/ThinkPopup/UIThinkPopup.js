import EventEmitter from '@/lib/dispatcher/EventEmitter.js'
import { getCursorPos } from '@/helpers/utils/index.js'
import { htmlspecialchars } from "@/helpers/utils/index.js";
import { GMain } from '@/helpers/ui'
import './main.scss'

export default class UIThinkPopup {
  constructor(elRp) {
    this.position = {}
    let bound = this
    let Events = new EventEmitter()
    bound.target = undefined
    bound.on = function (event, listener) {
      Events.on(event, listener)
    }

    bound.emit = function (event, data) {
      Events.emit(event, data)
    }
    bound.on('select', function (data) {
      if (typeof bound.onselect === 'function') bound.onselect(data)
    })
    bound.on('cancel', function (data) {
      if (typeof bound.oncancel === 'function') bound.oncancel(data)
    })

    bound.init(elRp)

    bound.popup = (data, target) => {
      bound.target = target
      if (!GMain.isElement(bound.element)) {
        bound.element = bound.ElementMenu(getCoords(elRp))
        bound.element.setData(data)
        document.body.appendChild(bound.element)
      } else {
        bound.remove()
      }
    }
    bound.remove = () => {
      if (GMain.isElement(bound.element)) {
        bound.element.remove()
        bound.element = undefined
      }
    }
    bound.focus = () => {
      if (bound.element instanceof HTMLElement) {
        bound.element.firstElementChild.focus()
      }
    }
    function getCoords(el) {
      // кроме IE8-
      var box = el.getBoundingClientRect()

      var body = document.body
      var docElem = document.documentElement

      var scrollTop = window.pageYOffset || docElem.scrollTop || body.scrollTop
      var scrollLeft =
        window.pageXOffset || docElem.scrollLeft || body.scrollLeft

      var clientTop = docElem.clientTop || body.clientTop || 0
      var clientLeft = docElem.clientLeft || body.clientLeft || 0

      var top = box.top + scrollTop - clientTop
      var bottom = box.bottom + scrollTop - clientTop
      var left = box.left + scrollLeft - clientLeft
      var right = box.right + scrollLeft - clientLeft

      return {
        pos: window.innerHeight - top < 200 ? true : false,
        top: Math.round(window.innerHeight - top),
        bottom: Math.round(bottom),
        left: Math.round(left),
        right: Math.round(window.innerWidth - right),
      }
    }
  }
  init(elRp) {
    let bound = this
    elRp.addEventListener('keydown', function (e) {
      switch (e.keyCode) {
        case 27:
          e.preventDefault()
          bound.remove()
          break
        case 38:
        case 40:
          let _pos = getCursorPos(elRp)
          if (
            _pos instanceof Object &&
            (_pos.start === 0 || _pos.start === elRp.value.length) &&
            GMain.isElement(bound.element) &&
            GMain.isElement(bound.element.firstElementChild)
          )
            bound.element.firstElementChild.focus()
          break
        case 13:
          e.preventDefault()
          bound.remove()
          break
        default:
          break
      }
      return true
    })
    document.addEventListener('click', function (e) {
      if (!bound.element) return
      if (
        bound.target !== e.target &&
        bound.element.compareDocumentPosition(e.target) !== 0 &&
        bound.element.compareDocumentPosition(e.target) !== 20
      )
        bound.remove()
      /* if (e.target !== _bound.popupmenu 
      && e.target	!==	elRp 
      && e.target.id !== "thnk_wdgt__ctrl_button") _bound.remove(); */
      return true
    })
  }
  ElementMenu(position) {
    let _bound = this
    let UI_Element = document.createElement('div')
    UI_Element.classList.add('thnk_wdgt_answers_popup')
    UI_Element.style.bottom = position.top + 15 + 'px'
    UI_Element.style.left = position.left + 'px'
    UI_Element.setData = function (data) {
      UI_Element.clear()
      if (Object.keys(data).length == 0) return {}
      let aK = Object.keys(data)
      for (var i = 0; i < aK.length; i++) {
        let _item = _bound.option(data[aK[i]])
        UI_Element.appendChild(_item)
      }
    }
    UI_Element.clear = function () {
      UI_Element.innerHTML = ''
    }
    return UI_Element
  }
  option(data) {
    let _bound = this
    let opt = document.createElement('div')
    opt.classList.add('thnk_wdgt_answers_item')
    opt.setAttribute('tabindex', '0')
    opt.setAttribute('data-id', data.id)
    if (!data.relevance) data.relevance = 0
    opt.innerHTML =
      htmlspecialchars(data.text) +
      (data.relevance ? ' (' + data.relevance + ')' : '') //"[" + data.id + "] " +
    opt.addEventListener('keydown', function (e) {
      switch (e.keyCode) {
        case 8:
          _bound.emit('cancel', data)
          e.preventDefault()
          break
        case 38:
          if (this.previousSibling == null) break
          else this.previousSibling.focus()
          e.preventDefault()
          break
        case 40:
          if (this.nextSibling == null) break
          else this.nextSibling.focus()
          e.preventDefault()
          break
      }
    })
    opt.addEventListener('keyup', function (e) {
      switch (e.keyCode) {
        case 8:
        case 27:
          _bound.emit('cancel', data)
          e.preventDefault()
          break
        case 13:
          _bound.emit('select', data)
          e.preventDefault()
          break
        default:
          break
      }
    })
    opt.addEventListener('mouseover', function (e) {
      this.focus()
    })
    opt.addEventListener('click', function (e) {
      _bound.emit('select', data)
      opt.parentElement.remove()
    })
    return opt
  }
  addResponse(data) {
    __cRspId = data.id
    __cRspText = data.text
    elRp.value = data.text
    elRp.focus()
  }
}
