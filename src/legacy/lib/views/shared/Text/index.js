
import { GMain } from "@/helpers/ui/index.js"
import './main.scss'

export default class UIText {
    static nodeInput() {
      var node = document.createElement('input')
      node.classList.add('__editable-field')
      node.setNodeAttributes = function (a) {
        GMain.setAttributes(this, a)
      }
      node.setText = function (t) {
        node.value = t
        return node
      }
      node.getText = function (t) {
        return node.value
      }
      node.afterUpdate = function (e) {
        /* .. */
      }
      node.disable = function (e) {
        this.setAttribute('disabled', 'disabled')
        return node
      }
      node.enable = function (e) {
        this.removeAttribute('disabled')
        return node
      }
      return node
    }
    static  nodeTextArea() {
      var node = document.createElement('textarea')
      node.classList.add('__editable-field')
      node.setNodeAttributes = function (a) {
        GMain.setAttributes(this, a)
      }
      node.setText = function (t) {
        node.value = t
        return node
      }
      node.getText = function (t) {
        return node.value
      }
      return node
    }
    static inputHidden(a) {
      var inHidden = this.nodeInput()
      a.type = 'hidden'
  
      inHidden.setNodeAttributes(a)
      return inHidden
    }
    static editTextArea(a) {
      var inTextArea = this.nodeTextArea()
      a.type = 'text'
      inTextArea.setNodeAttributes(a)
      return inTextArea
    }
    static editText(a) {
      var inText = this.nodeInput()
      a.type = 'text'
      inText.setNodeAttributes(a)
      return inText
    }
    static editNumber(a) {
      var inText = this.nodeInput()
      a.type = 'number'
      a.min = a && typeof a.min === 'number' ? a.min : 0
      a.max = a && typeof a.max === 'number' ? a.max : 100
      inText.setNodeAttributes(a)
      inText.onkeydown = (e) => {
        if (
          ~[
            'Digit0',
            'Digit1',
            'Digit2',
            'Digit3',
            'Digit4',
            'Digit5',
            'Digit6',
            'Digit7',
            'Digit8',
            'Digit9',
            'Numpad0',
            'Numpad1',
            'Numpad2',
            'Numpad3',
            'Numpad4',
            'Numpad5',
            'Numpad6',
            'Numpad7',
            'Numpad8',
            'Numpad9',
            'Backspace',
            'ArrowUp',
            'ArrowDown',
            'ArrowLeft',
            'ArrowRight',
          ].indexOf(e.code)
        )
          return true
        else return false
      }
  
      inText.addEventListener('change', (e) => {
        let minValue = parseInt(inText.getAttribute('min'))
        let maxValue = parseInt(inText.getAttribute('max'))
        let _value = parseInt(inText.value)
  
        if (typeof minValue == 'number' && _value < minValue) inText.value = minValue
        if (typeof maxValue == 'number' && _value > maxValue) inText.value = maxValue
      })
      inText.setValue = function (n) {
        if (typeof n == 'number') inText.value = n
        return inText
      }
      return inText
    }
    static editName(a) {
      var inName = this.nodeInput()
      inName.classList.add('__user-name')
      a.type = 'text'
      inName.setNodeAttributes(a)
      return inName
    }
    static editOrganizationName(a) {
      var inName = this.nodeInput()
      inName.classList.add('__organization-name')
      a.type = 'text'
      inName.setNodeAttributes(a)
      return inName
    }
    static editMail(a) {
      var inMail = this.nodeInput()
      a.type = 'text'
      inMail.setNodeAttributes(a)
      return inMail
    }
    static editURL(a) {
      var inURL = this.nodeInput()
      a.type = 'text'
      inURL.setNodeAttributes(a)
      return inURL
    }
    static editPhone(a) {
      var inPhone = this.nodeInput()
      a.type = 'text'
      inPhone.setNodeAttributes(a)
      return inPhone
    }
    static editPassword(a) {
      var inPasswd = this.nodeInput()
      a.type = 'password'
      a.autocomplete = 'new-password'
      a.autocorrect = 'off'
      a.autocapitalize = 'off'
  
      inPasswd.setNodeAttributes(a)
      return inPasswd
    }
    static Label(a) {
      var label = document.createElement('label')
      if (a !== undefined && a.caption !== null) label.innerHTML = a.caption
      label.setCaption = function (t) {
        label.innerHTML = t
      }
      return label
    }
    static LabelStatus(a) {
      let label = this.Label()
      label.classList.add('grv_watch__label-status')
      if (a !== undefined) label.setCaption(a[0])
  
      label.setState = function (s) {
        if (s) {
          this.classList.remove('grv_watch__offline')
          this.classList.add('grv_watch__online')
          if (a !== undefined) this.setCaption(a[0])
        } else {
          this.classList.remove('grv_watch__online')
          this.classList.add('grv_watch__offline')
          if (a !== undefined) this.setCaption(a[1])
        }
        return this
      }
      return label
    }
    static LabelBlocked(caption) {
      let label = this.Label()
      label.classList.add('grv_watch__label-status')
      label.setCaption(caption)
      label.classList.add('grv_watch__blocked')
      return label
    }
    static LabelOffline(a) {
      if (a == undefined) a = ['online', 'offline']
      let label = this.LabelStatus(a)
      label.setState(false)
      return label
    }
    static LabelOnline(a) {
      if (a == undefined) a = ['online', 'offline']
      let label = this.LabelStatus(a)
      label.setState(true)
      return label
    }
}
