import { GMain } from '../ui/index.js';
import Preferences from 'Lib/preferences'

(function (G, U) {
  /**  *  *  *  *  *  *  *  *  *  *  *  *  *  *  *  *  *  *  *  *  *
   *    Java Script
   *	 date: 05.10.2018 ver: 2.0.15
   *	 company: Gravity Development Ltd.
   *    Gravity Consultant Application
   *    gWindow Module
   *    (c) Copyright: 2016-2018, Autor: Klimentiev Dmitry Vladimirovich
   *    email: dvklimentiev@gmail.com tel: +79058373107
   *    All right reserved
   *  *  *  *  *  *  *  *  *  *  *  *  *  *  *  *  *  *  *  *  *  *  **/

  /** Пример использования
   * gWindow = new GWindows()
   * gWindow.Open("[Text Заголовок окна]",
   *				  "[HTML Содержимое окна] or [HTML Object]",
   *				  {mode:'FIXED',width:"200px",height:"230px"}
   *			)
   *
   * settings: {
   *				mode: 'FULL' OR 'FIXED'
   *				width: '700px',
   *				height: '400px',
   *				control: {close:true, minimize:false, resize:false}
   *}
   **/

  G.GWindows = function () {
    var __drop = false
    if (G.GW__handle == null) G.GW__handle = 1
    else G.GW__handle++

    function __constructor() {
      return true
    }
    __constructor.__createWindow = function (settings) {
      let divWindow = document.createElement('div')
      divWindow.className = 'grv-gwindow__main'

      let divWindowContainer = document.createElement('div')
      divWindowContainer.className = 'grv-gwindow__container'

      if (settings.control != null) {
        var btnCtrl = settings.control
      } else {
        var btnCtrl = { close: false, minimize: false, resize: false }
      }

      if (settings.mode == 'FULL') {
        divWindow.style.padding = '8px'
        if (settings.width) divWindowContainer.style.width = settings.width
        if (settings.height) divWindowContainer.style.height = settings.height
      } else if (settings.mode == 'MODAL') {
        divWindow.style.padding = 0

        if (settings.width) divWindowContainer.style.width = settings.width
        if (settings.height) {
          let wH = document.documentElement.clientHeight
          let cH = parseInt(settings.height)
          if (!isNaN(cH) && wH - cH > 20) {
            divWindowContainer.style.height = cH + 'px'
            let marginTop = Math.max((wH - cH) / 2, 10)
            divWindowContainer.style.marginTop = marginTop + 'px'
          }
        }
      } else if (settings.width && settings.height) {
        divWindow.style.width = settings.width
        divWindow.style.height = settings.height
        divWindow.style.padding = '0'

        divWindow.style.top = (GW__handle % 5) * 30 + 'px'
        divWindow.style.left = (GW__handle % 5) * 30 + 'px'
      }

      divWindow.style.zIndex = 20

      var divWindowHeader = document.createElement('div')
      divWindowHeader.className = 'grv-gwindow__head'

      var divWindowHCaption = document.createElement('div')
      divWindowHCaption.classList.add('grv-gwindow__head')
      divWindowHCaption.classList.add('caption')

      var _caption = document.createElement('span')
      divWindowHCaption.appendChild(_caption)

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
          __constructor.Close(divWindow)
        }
        divButtonsControlSet.appendChild(divBtnClose)
      } else {
        var divWindowIcon = document.createElement('div')
        divWindowIcon.classList.add('button-ctrl')
        divWindowIcon.classList.add('window-icon')
        var lnkWindow = document.createElement('a')
        lnkWindow.href = 'javascript:void(0);'
        divWindowIcon.appendChild(lnkWindow)

        divWindowIcon.addEventListener('click', () => {
          __constructor.Close(divWindow)
        })
        divWindowHeader.appendChild(divWindowIcon)
      }

      divWindowHeader.appendChild(divWindowHCaption)
      divWindowHeader.appendChild(divButtonsControlSet)

      var divWindowMain = document.createElement('div')
      divWindowMain.className = 'grv-gwindow__content'

      divWindowContainer.appendChild(divWindowHeader)
      divWindowContainer.appendChild(divWindowMain)

      divWindow.appendChild(divWindowContainer)

      divWindow.setCaption = function (text) {
        _caption.innerHTML = typeof text === 'string' ? text : ''
      }
      divWindow.close = function () {
        this.remove()
      }
      divWindow.setContent = function (content) {
        if (content instanceof HTMLElement) {
          divWindowMain.appendChild(content)
        } else if (typeof content === 'string') {
          divWindowMain.innerHTML = content
          let arrScript = divWindowMain.querySelectorAll('script')
          for (var i = 0; i < arrScript.length; i++) {
            var s = arrScript[i]
            (1, eval)(s.textContent)
          }
        }
      }

      divWindow.setObjContent = function (content) {
        //Функция обратной совместимости
        this.setContent(content)
      }

      divWindowHeader.onmousedown = function (e) {
        if (e.which != 1) return

        var scrollTop = window.pageYOffset || document.scrollTop || document.body.scrollTop
        var scrollLeft = window.pageXOffset || document.scrollLeft || document.body.scrollLeft

        var coords = getCoords(divWindow)
        divWindow.shiftX = e.pageX - coords.left + scrollLeft
        divWindow.shiftY = e.pageY - coords.top + scrollTop
        __drop = true

        windowPopup(divWindow)
        document.onselectstart = function () {
          return false
        }
      }

      document.addEventListener('mousemove', function (e) {
        if (settings.mode == 'FULL' || settings.mode == 'MODAL') return true
        if (__drop) setTimeout(moveAt(e, divWindow), 100)
      })

      document.addEventListener('mouseup', function (e) {
        __drop = false
        document.onselectstart = function () {
          return true
        }
      })

      divWindow.ondragstart = function () {
        return false
      }

      document.body.appendChild(divWindow)

      divWindow.onclick = function (event) {
        var target = event.target
        if (target.classList.contains('item-close')) __constructor.Close(divWindow)
      }

      return divWindow
    }
    __constructor.Close = function (el) {
      el.remove()
    }
    __constructor.Open = function (caption, content, settings, callback) {
      if (settings == undefined)
        settings = {
          mode: 'FULL', //FULL, FIXED
          width: '700px',
          height: '400px',
          control: { close: true, minimize: false, resize: false },
        }

      let __cWindow = __constructor.__createWindow(settings)
      __cWindow.setCaption(caption)
      if (typeof content == 'object') __cWindow.setObjContent(content)
      else __cWindow.setContent(content)

      this.__show(__cWindow)
      if (typeof callback == 'function') callback(__cWindow)
      return __cWindow
    }
    __constructor.__hide = function (el) {
      el.style.display = 'none'
    }
    __constructor.__show = function (el) {
      el.style.display = 'inline-block'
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

    return __constructor
  }
})(window, undefined);

