/* 
	Пример использования:
	UIAlertController.show("Заголовок", "Вопрос?", 1, 
    function(res){ 
      if (res) метод(id); }, 
						id)
*/

import './main.scss'
//G.UIAlertController = ModalDialog

export default class UIAlertController {
  constructor(txtCaption, txtMessage, intType, callback, element) {
    this.name = ''
    let overlay_frame = document.createElement('div')
    overlay_frame.className = 'modal-dialog__overlay'

    let main_frame = document.createElement('div')
    main_frame.className = 'modal-dialog'
    let Header = document.createElement('div')
    Header.className = 'modal-dialog__header'
    let Caption = document.createElement('div')
    Caption.classList.add('modal-dialog__caption')
    let btnClose = document.createElement('button')
    btnClose.classList.add('modal-dialog__close')
    btnClose.setAttribute('type', 'button')
    btnClose.innerHTML = '&#215;'
    Header.appendChild(Caption)
    Header.appendChild(btnClose)

    let Message = document.createElement('div')
    Message.className = 'modal-dialog__message'

    let Footer = document.createElement('div')
    Footer.className = 'modal-dialog__footer'

    main_frame.appendChild(Header)
    main_frame.appendChild(Message)
    main_frame.appendChild(Footer)

    overlay_frame.appendChild(main_frame)

    this.controllElement = null

    this.close = close = function () {
      if (!(overlay_frame instanceof HTMLElement)) return

      overlay_frame.classList.remove('__visible')

      setTimeout(() => {
        overlay_frame.remove()
      }, 220)
    }

    this.setCaption = function (txtCaption) {
      Caption.innerHTML = txtCaption
    }
    this.setMessage = function (txtMessage) {
      Message.innerHTML = txtMessage
    }
    this.addCtrlButton = function (el) {
      return Footer.appendChild(el)
    }
    this.createBtnOk = function (onclick) {
      var btnOk = document.createElement('button')
      btnOk.classList.add('modal-dialog__button-submit')
      btnOk.innerHTML = 'Ok'
      if (typeof onclick === 'function')
        btnOk.addEventListener('click', onclick)
      return btnOk
    }
    this.createBtnYes = function (onclick) {
      var btnY = document.createElement('button')
      btnY.classList.add('modal-dialog__button-yes')
      btnY.innerHTML = 'Да'
      if (typeof onclick === 'function') btnY.addEventListener('click', onclick)
      return btnY
    }
    this.createBtnNo = function (onclick) {
      var btnN = document.createElement('button')
      btnN.classList.add('modal-dialog__button-no')
      btnN.innerHTML = 'Нет'
      if (typeof onclick === 'function') btnN.addEventListener('click', onclick)
      return btnN
    }
    this.createBtnAccept = function (onclick) {
      var btnAc = document.createElement('button')
      btnAc.classList.add('modal-dialog__button-submit')
      btnAc.innerHTML = 'Принять'
      if (typeof onclick === 'function')
        btnAc.addEventListener('click', onclick)
      return btnAc
    }
    this.createBtnCancel = function (onclick) {
      var btnC = document.createElement('button')
      btnC.classList.add('modal-dialog__button-cancel')
      btnC.innerHTML = 'Отмена'
      if (typeof onclick === 'function') btnC.addEventListener('click', onclick)
      return btnC
    }
    this.createButton = function (option, onclick) {
      var btn = document.createElement('button')
      btn.classList.add('modal-dialog__button-submit')
      btn.innerHTML = option.caption ? option.caption : 'button'
      if (typeof onclick === 'function') btn.addEventListener('click', onclick)
      return btn
    }
    this.show = function (txtCaption, txtMessage, type, callback, element) {
      let intType = type || 0
      this.setCaption(txtCaption)
      this.setMessage(txtMessage)

      switch (intType) {
        case 1:
        case 'YES_NO_CANCEL':
          this.controllElement = this.addCtrlButton(
            this.createBtnYes(function () {
              close()
              if (typeof callback === 'function') callback(true, element)
            }),
          )
          this.addCtrlButton(
            this.createBtnNo(function () {
              close()
              if (typeof callback === 'function') callback(false, element)
            }),
          )
          this.addCtrlButton(
            this.createBtnCancel(function () {
              close()
              if (typeof callback === 'function') callback(false, element)
            }),
          )
          btnClose.addEventListener('click', function (e) {
            close()
            if (typeof callback === 'function') callback(false, element)
          })
          break
        case 2:
        case 'YES_NO':
          this.controllElement = this.addCtrlButton(
            this.createBtnYes(function () {
              close()
              if (typeof callback === 'function') callback(true, element)
            }),
          )
          this.addCtrlButton(
            this.createBtnNo(function () {
              close()
              if (typeof callback === 'function') callback(false, element)
            }),
          )
          btnClose.addEventListener('click', function (e) {
            close()
            if (typeof callback === 'function') callback(false, element)
          })
          break
        case 3:
        case 'ACCEPT_CANCEL':
          this.controllElement = this.addCtrlButton(
            this.createBtnAccept(function () {
              close()
              if (typeof callback === 'function') callback(true, element)
            }),
          )
          this.addCtrlButton(
            this.createBtnCancel(function () {
              close()
              if (typeof callback === 'function') callback(false, element)
            }),
          )
          btnClose.addEventListener('click', function (e) {
            close()
            if (typeof callback === 'function') callback(false, element)
          })
          break
        case 4:
        case 'RECONNECT':
          this.controllElement = this.addCtrlButton(
            this.createButton({ caption: 'Reconnect ...' }, function () {
              if (typeof callback === 'function') callback(true, element)
            }),
          )
          btnClose.addEventListener('click', function (e) {
            if (typeof callback === 'function') callback(true, element)
          })
          break
        case 0:
        case 'OK':
        default:
          this.controllElement = this.addCtrlButton(
            this.createBtnOk(function () {
              close()
              if (typeof callback === 'function') callback(true, element)
            }),
          )
          btnClose.addEventListener('click', function (e) {
            close()
            if (typeof callback === 'function') callback(false, element)
          })
          break
      }

      if (this.controllElement instanceof HTMLElement) {
        this.controllElement.focus()
      }
      document.body.appendChild(overlay_frame)

      requestAnimationFrame(() => {
        overlay_frame.classList.add('__visible')
      })
    }

    this.show(txtCaption, txtMessage, intType, callback, element)
  }
}
