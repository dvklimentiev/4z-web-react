/**  *  *  *  *  *  *  *  *  *  *  *  *  *  *  *  *  *  *  *  *  *
 *date: 05.10.2018 ver: 2.0.15
 *	 company: Gravity Development Ltd.
 *    Gravity Consultant Application
 *    gWindow Module
 *    (c) Copyright: 2016-2018, Autor: Klimentiev Dmitry Vladimirovich
 *    email: dvklimentiev@gmail.com tel: +79058373107
 *    All right reserved
 *  *  *  *  *  *  *  *  *  *  *  *  *  *  *  *  *  *  *  *  *  *  **/

import UIView from 'UIKit/View'
import Preferences from 'Lib/preferences'
import './main.scss'

/** Пример использования
 * settings: {
 *				mode: 'FULL' OR 'FIXED'
 *				width: '700px',
 *				height: '400px',
 *				control: {close:true, minimize:false, resize:false}
 *}
 **/

export default class UIPopupWindow extends UIView {
  constructor(id, settings) {
    super()
    let bundle = this
    bundle.element = createElement(id, settings)

    function createElement(id, settings) {
      if (typeof id != 'number') id = 0
      let __drop = false
      let element = document.createElement('div')
      element.className = 'grv-gwindow__main'

      let elementContainer = document.createElement('div')
      elementContainer.className = 'grv-gwindow__container'

      if (settings.control != null) {
        var btnCtrl = settings.control
      } else {
        var btnCtrl = { close: false, minimize: false, resize: false }
      }

      if (settings.mode == 'FULL') {
        element.style.padding = '8px'
        if (settings.width) elementContainer.style.width = settings.width
        if (settings.height) elementContainer.style.height = settings.height
      } else if (settings.mode == 'MODAL') {
        element.style.padding = 0

        if (settings.width) elementContainer.style.width = settings.width
        if (settings.height) {
          let wH = document.documentElement.clientHeight
          let cH = parseInt(settings.height)
          if (!isNaN(cH) && wH - cH > 20) {
            elementContainer.style.height = cH + 'px'
            let marginTop = Math.max((wH - cH) / 2, 10)
            elementContainer.style.marginTop = marginTop + 'px'
          }
        }
      } else if (settings.width && settings.height) {
        element.style.width = settings.width
        element.style.height = settings.height
        element.style.padding = '0'

        element.style.top = (id % 5) * 30 + 'px'
        element.style.left = (id % 5) * 30 + 'px'
      }

      element.style.zIndex = 20

      var elementHeader = document.createElement('div')
      elementHeader.className = 'grv-gwindow__head'

      var elementHCaption = document.createElement('div')
      elementHCaption.classList.add('grv-gwindow__head')
      elementHCaption.classList.add('caption')

      var _caption = document.createElement('span')
      elementHCaption.appendChild(_caption)

      var divButtonsControlSet = document.createElement('div')
      divButtonsControlSet.classList.add('grv-gwindow__head')
      divButtonsControlSet.classList.add('panel')

      if (btnCtrl.minimize) {
        var divBtnMinimaize = document.createElement('div')
        divBtnMinimaize.classList.add('button-ctrl')
        divBtnMinimaize.classList.add('minimaize')

        var lnkMinimaize = document.createElement('a')
        lnkMinimaize.href = 'javascript:void(0);'
        var lnkMinimaizeImg = document.createElement('img')
        lnkMinimaizeImg.src = '/templates/default/img/general/icon-min.png'
        lnkMinimaize.appendChild(lnkMinimaizeImg)

        divBtnMinimaize.appendChild(lnkMinimaize)
        divButtonsControlSet.appendChild(divBtnMinimaize)
      }

      if (btnCtrl.resize) {
        var divBtnResize = document.createElement('div')
        divBtnResize.classList.add('button-ctrl')
        divBtnResize.classList.add('resize')

        var lnkResize = document.createElement('a')
        lnkResize.href = 'javascript:void(0);'
        var lnkResizeImg = document.createElement('img')
        lnkResizeImg.src = '/templates/default/img/general/icon-resize.png'
        lnkResize.appendChild(lnkResizeImg)

        divBtnResize.appendChild(lnkResize)
        divButtonsControlSet.appendChild(divBtnResize)
      }

      if (btnCtrl.close) {
        var divBtnClose = document.createElement('div')
        divBtnClose.classList.add('button-ctrl')
        divBtnClose.classList.add('close')
        divBtnClose.innerText = GRes.Button.Close[Preferences.G_LOC]

        divBtnClose.onclick = function () {
          element.close(element)
        }
        divButtonsControlSet.appendChild(divBtnClose)
      } else {
        var elementIcon = document.createElement('div')
        elementIcon.classList.add('button-ctrl')
        elementIcon.classList.add('window-icon')
        var lnkWindow = document.createElement('a')
        lnkWindow.href = 'javascript:void(0);'
        elementIcon.appendChild(lnkWindow)

        elementIcon.addEventListener('click', () => {
          bundle.close(element)
        })
        elementHeader.appendChild(elementIcon)
      }

      elementHeader.appendChild(elementHCaption)
      elementHeader.appendChild(divButtonsControlSet)

      var elementMain = document.createElement('div')
      elementMain.className = 'grv-gwindow__content'

      if (settings.overflowY) {
        elementMain.style.overflowY = settings.overflowY
      }

      elementContainer.appendChild(elementHeader)
      elementContainer.appendChild(elementMain)

      element.appendChild(elementContainer)

      element.setCaption = function (text) {
        _caption.innerHTML = typeof text === 'string' ? text : ''
      }
      element.close = function () {
        this.remove()
      }
      element.setContent = function (content) {
        if (content instanceof HTMLElement) {
          elementMain.appendChild(content)
        } else if (typeof content === 'string') {
          elementMain.innerHTML = content
        }
      }

      elementHeader.onmousedown = function (e) {
        if (e.which != 1) return

        var scrollTop =
          window.pageYOffset || document.scrollTop || document.body.scrollTop
        var scrollLeft =
          window.pageXOffset || document.scrollLeft || document.body.scrollLeft

        var coords = getCoords(element)
        element.shiftX = e.pageX - coords.left + scrollLeft
        element.shiftY = e.pageY - coords.top + scrollTop
        __drop = true

        windowPopup(element)
        document.onselectstart = function () {
          return false
        }
      }

      document.addEventListener('mousemove', function (e) {
        if (settings.mode == 'FULL' || settings.mode == 'MODAL') return true
        if (__drop) setTimeout(moveAt(e, element), 100)
      })

      document.addEventListener('mouseup', function (e) {
        __drop = false
        document.onselectstart = function () {
          return true
        }
      })
      element.ondragstart = function () {
        return false
      }
      element.onclick = function (event) {
        var target = event.target
        if (target.classList.contains('item-close')) bundle.close(element)
      }

      return element
    }
    function moveAt(e, el) {
      var wW = document.documentElement.clientWidth
      var wH = document.documentElement.clientHeight
      var moveX = e.pageX - el.shiftX
      var moveY = e.pageY - el.shiftY

      if (moveX > 0 && moveX < wW) el.style.left = moveX + 'px'
      if (moveY > 0 && moveY < wH - 20) el.style.top = moveY + 'px'
    }
    function getCoords(elem) {
      var box = elem.getBoundingClientRect()
      var body = document.body
      var docEl = document.documentElement
      var scrollTop = window.pageYOffset || docEl.scrollTop || body.scrollTop
      var scrollLeft = window.pageXOffset || docEl.scrollLeft || body.scrollLeft
      var clientTop = docEl.clientTop || body.clientTop || 0
      var clientLeft = docEl.clientLeft || body.clientLeft || 0
      var top = box.top + scrollTop - clientTop
      var left = box.left + scrollLeft - clientLeft
      return { top: Math.round(top), left: Math.round(left) }
    }
    function windowPopup(el) {
      var arrWs = document.querySelectorAll('.form-modal')
      for (let i = 0; i < arrWs.length; i++) {
        arrWs[i].style.zIndex = 15
      }
      el.style.zIndex = 20
    }
  }
  setContent(a) {
    this.element.setContent(a)
  }
  close() {
    this.element.close()
  }
  setCaption(t) {
    this.element.setCaption(t)
  }
  hide() {
    this.element.classList.remove('__visible')

    setTimeout(() => {
      this.element.style.display = 'none'
    }, 220)
  }

  show() {
    this.element.style.display = 'inline-block'

    requestAnimationFrame(() => {
      this.element.classList.add('__visible')
    })
  }
}
