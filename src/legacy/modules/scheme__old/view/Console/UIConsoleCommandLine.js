import GRes from 'GRes'
import UIView from "UIKit/View"
import UIText from 'UIKit/Text'
import UIButton from 'UIKit/Button'
import UIPopupMenu from 'UIKit/PopupMenu'
import UIThinkPopup from '../ThinkPopup/UIThinkPopup.js'
import Preferences from 'Lib/preferences/index.js' 
import './console.scss'

export default class UIConsoleCommandLine extends UIView {
  //createSendForm()
  constructor() {
    super()
    
    let bound = this
    bound.enable = true

    bound.on('select', function (e) {
      if (typeof bound.onselect === 'function') bound.onselect(e)
    })
    bound.on('update', function (e) {
      if (typeof bound.onupdate === 'function') bound.onupdate(e)
    })
    bound.on('type', function (e) {
      if (typeof bound.ontype === 'function') bound.ontype(e)
    })
    bound.on('upload', function (e) {
      if (typeof bound.onupload === 'function') bound.onupload(e)
    })
    bound.on('think', function (e) {
      if (typeof bound.onthink === 'function') bound.onthink(e)
    })

    bound.onupdate = function (e) {
      /* ... */
    }
    bound.onupload = function (e) {
      /* ... */
    }
    bound.ontype = function (e) {
      /* ... */
    }
    bound.onthink = function (e) {
      /* ... */
    }

    bound.element = new ElementBox()
    bound.thinkmenu = function (data, target) {
      bound.element.thinkmenu(data, target)
    }
    bound.thinkfocus = function () {
      bound.element.thinkfocus()
    }
    bound.thinkhide = function (data) {
      bound.element.thinkhide(data)
    }
    bound.insert = function (t) {
      if (typeof t === 'string') bound.element.insert(t)
    }
    bound.insert = function (t) {
      if (typeof t === 'string') bound.element.insert(t)
    }
    bound.enabled = function () {
      bound.element.enabled()
    }
    bound.disabled = function () {
      bound.element.disabled()
    }

    function ElementBox() {
      let isEnabled = true
      let element = document.createElement('div')
      element.classList.add('grv_watch__send-form')
      let Element_Wrap = document.createElement('div')
      Element_Wrap.classList.add('grv_watch__send-form--wrap')

      let txtInput = UIText.editTextArea({
        autofocus: 'autofocus',
        id: 'dialog-input-message',
        placeholder: GRes.Edit.message[Preferences.G_LOC],
      })
      txtInput.classList.add('grv_watch__text-field')

      let btnSend = UIButton.Send({ id: 'dialog-submit-message' })

      let thinker = new UIThinkPopup(txtInput)
      let UI_PopupMenu = new UIPopupMenu().create(GRes.DialogInput.popupmenu.items)

      let ctrlThinker = new ElementThinker()
      let addPanelFeed = document.createElement('div')
      addPanelFeed.classList.add('grv_watch__controls-items--wrap')

      let _tblFeed = document.createElement('table')
      _tblFeed.classList.add('_table-feed')
      let _tblFeedRow01 = document.createElement('tr')
      _tblFeedRow01.classList.add('_row-feed')

      let _tblFeedCell01 = document.createElement('td')
      _tblFeedCell01.classList.add('_cell-feed')
      let _tblFeedCell02 = document.createElement('td')
      _tblFeedCell02.classList.add('_cell-feed')
      let _tblFeedCell03 = document.createElement('td')
      _tblFeedCell03.classList.add('_cell-feed')

      _tblFeedRow01.appendChild(_tblFeedCell01)
      _tblFeedRow01.appendChild(_tblFeedCell02)
      _tblFeedRow01.appendChild(_tblFeedCell03)

      _tblFeed.appendChild(_tblFeedRow01)

      addPanelFeed.appendChild(ctrlThinker)

      _tblFeedCell01.appendChild(addPanelFeed)
      _tblFeedCell02.appendChild(txtInput)
      _tblFeedCell03.appendChild(btnSend)

      Element_Wrap.appendChild(_tblFeed)
      element.appendChild(Element_Wrap)

      thinker.onselect = function (data) {
        txtInput.value = data.text
        txtInput.focus()
        bound.emit('select', data)

        thinker.remove()
      }

      thinker.oncancel = function (data) {
        txtInput.focus()
        thinker.remove()
      }

      txtInput.onfocus = function (e) {
        if (this.value.length > 0) element.enabledButtonSend()
        else element.disabledButtonSend()
        return true
      }

      txtInput.addEventListener('contextmenu', function (e) {
        bound.emit('contextmenu', { contextmenu: UI_PopupMenu })
        _handleContextMenu(e)
        e.preventDefault()
      })

      btnSend.addEventListener('click', function (e) {
        if (this.classList.contains('grv_watch__btn-enable') && txtInput.value.length) {
          bound.emit('update', { target: txtInput, data: txtInput.value })
          element.disabledButtonSend()
          txtInput.clear()
        }
      })

      txtInput.addEventListener('keyup', function (e) {
        ///Исключаем обработку нажатия горячих сочетаний клавишь
        if (e.ctrlKey && (e.key == 'q' || e.key == 'Q' || e.key == 'й' || e.key == 'Й')) {
          bound.emit('think', null)
          e.preventDefault()
          return
        }

        if (
          (e.keyCode > 8 && e.keyCode < 13) ||
          (e.keyCode > 13 && e.keyCode <= 46) ||
          (e.keyCode > 91 && e.keyCode <= 93) ||
          (e.keyCode > 112 && e.keyCode <= 123) ||
          e.keyCode === 144 ||
          e.keyCode === 145
        ) {
        } else if (e.keyCode === 13) {
          e.preventDefault()
        } else {
          bound.emit('type', { target: txtInput, data: txtInput.value })
          if (this.value.length > 0) element.enabledButtonSend()
          else element.disabledButtonSend()
        }
      })

      txtInput.addEventListener('keydown', function (e) {
        switch (e.keyCode) {
          case 13:
            e.preventDefault()
            if (isEnabled && txtInput.value.length) {
              bound.emit('update', { target: txtInput, data: txtInput.value })
              element.disabledButtonSend()
              this.clear()
            }
            break
          default:
            break
        }
      })

      txtInput.addEventListener('input', _handleTextareaAutoResize)
      txtInput.addEventListener('cut', _handleTextareaAutoResize)
      txtInput.addEventListener('past', _handleTextareaAutoResize)
      txtInput.addEventListener('focus', _handleTextareaAutoResize)
      txtInput.addEventListener('blur', _handleTextareaAutoResize)
      txtInput.addEventListener('change', _handleTextareaAutoResize)

      txtInput.addEventListener('focus', function (e) {
        if (this.value.length < 3 && this.value.length > 0) {
          bound.emit('think', e)
        }
        e.preventDefault()
        return false
      })

      txtInput.clear = function () {
        this.value = ''
        var event = new Event('change')
        this.dispatchEvent(event)
      }

      element.enabledButtonSend = () => {
        if (isEnabled) btnSend.classList.add('grv_watch__btn-enable')
      }

      element.disabledButtonSend = function () {
        btnSend.classList.remove('grv_watch__btn-enable')
      }

      element.insert = function (t) {
        insertTextAtCursor(txtInput, t)
        txtInput.focus()
      }

      element.thinkmenu = function (data, target) {
        target = target instanceof HTMLElement ? target : txtInput
        thinker.popup(data, target)
      }

      element.thinkfocus = function () {
        thinker.focus()
      }

      element.thinkhide = function (data) {
        thinker.remove()
      }

      function _handleContextMenu(e) {
        if (UI_PopupMenu instanceof UIPopupMenu) {
          UI_PopupMenu.show(e)
          UI_PopupMenu.once('select', function (e) {
            switch (e.index) {
              case 1:
                bound.emit('past', e)
                break
              case 2:
                ctrItemFile.open()
                break
              case 3:
                bound.emit('think', null)
                break
              default:
                break
            }
          })
        }
      }

      element.enabled = () => {
        isEnabled = true
        if (txtInput.value.length > 0) element.enabledButtonSend()
      }

      element.disabled = () => {
        isEnabled = false
        element.disabledButtonSend()
      }

      return element
    }

    function ElementThinker() {
      let element = document.createElement('div')
      element.classList.add('grv_watch__controls-item')
      let btnThinker = document.createElement('button')
      btnThinker.setAttribute('type', 'button')
      btnThinker.classList.add('grv_watch__controls-thinker')
      btnThinker.setAttribute('id', 'thnk_wdgt__ctrl_button')

      btnThinker.onclick = function (e) {
        bound.emit('think', e)
        e.preventDefault()
        return false
      }
      element.show = function () {
        btnThinker.classList.remove('__disabled')
      }
      element.hide = function () {
        btnThinker.classList.add('__disabled')
      }

      element.appendChild(btnThinker)
      return element
    }

    function _handleTextareaAutoResize(e) {
      let _this = e.target
      let cH = _this.scrollHeight
      let _style = window.getComputedStyle(_this)

      let _lH = parseInt(_style.lineHeight, 10)
      let _curMaxH = parseInt(_style.height, 10)

      let _offset = cH - _this.offsetHeight
      if (_offset > 0 && _curMaxH < _lH * 5) {
        _this.style.minHeight = _curMaxH + Math.round(_offset / _lH) * _lH + 'px'
      } else if (_curMaxH > _lH && _this.offsetHeight >= cH) {
        let _lineH = getWh(_this)
        let _lOffset = _curMaxH - _lineH
        if (_lOffset > 0) {
          _this.style.minHeight = Math.max(_lH, _curMaxH - Math.round(_lOffset / _lH) * _lH) + 'px'
        }
      } else {
        //
      }
      function getWh(el) {
        let tst = document.createElement('div')
        let _cmp = window.getComputedStyle(el)

        tst.style.position = 'fixed'
        tst.style.top = '-9999px'
        tst.style.height = 'auto'
        tst.style.left = '-9999px'
        tst.style.width = _cmp.width
        tst.style.fontSize = _cmp.fontSize
        tst.style.fontWeight = _cmp.fontWeight
        tst.style.lineHeight = _cmp.lineHeight
        tst.innerHTML = el.value
        el.parentElement.insertBefore(tst, el)
        let _res = parseInt(tst.clientHeight, 10)
        el.parentElement.removeChild(tst)
        return _res
      }
    }
  }
}
