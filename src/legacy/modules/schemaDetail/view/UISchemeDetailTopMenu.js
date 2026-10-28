import GRes from 'GRes'

import UIOptionsMenuView from 'UIKit/OptionsMenuView'
import EventEmitter from '@/lib/dispatcher/EventEmitter.js'
import Preferences from 'Lib/preferences/index.js'
import UIButton from 'UIKit/Button'

export default function UISchemeDetailTopMenu() {
  let bundle = this
  let UI_Events = new EventEmitter()

  function __constructor() {
    bundle.element = new ElementMenu()
    bundle.Tabs = {}
    bundle.on = function (event, callback) {
      UI_Events.on(event, callback)
    }
    bundle.onselect = function (e) {
      /* ... */
    }
    bundle.on('select', function (e) {
      if (typeof bundle.onselect === 'function') bundle.onselect(e)
    })
    bundle.on('pageopen', function (e) {
      if (typeof bundle.onpageopen === 'function') bundle.onpageopen(e)
    })

    bundle.setCurrentPage = function (url, title) {
      bundle.element.setCurrentPage(url, title)
    }
    bundle.setName = function (text) {
      bundle.element.setName(text)
    }
    bundle.setOnline = function (s) {
      bundle.element.setOnline(s)
    }
    bundle.setEditable = function (value) {
      bundle.element.setEditable(value)
    }
  }

  function ElementMenu() {
    let canEdit = true
    let _cPage = { url: 'javascript:void(0);', title: '-' }
    let menuOptons = new UIOptionsMenuView()

    let UI_Element_Bound = document.createElement('div')
    UI_Element_Bound.classList.add('gwf__object-ctrl--panel')

    let _wrap01 = document.createElement('div')
    _wrap01.classList.add('dialog-menu__item-wrap')
    _wrap01.classList.add('__wrap01')

    let _wrap02 = document.createElement('div')
    _wrap02.classList.add('dialog-menu__item-wrap')
    _wrap02.classList.add('__wrap02')

    let viewHeader = document.createElement('div')
    viewHeader.classList.add('dialog-menu__header')

    let btnHeaderBack = document.createElement('div')
    btnHeaderBack.classList.add('object-menu-button-back')
    let lblHeaderName = document.createElement('div')
    lblHeaderName.classList.add('dialog-menu__header--name')

    viewHeader.appendChild(btnHeaderBack)
    viewHeader.appendChild(lblHeaderName)
    _wrap01.appendChild(viewHeader)

    let cTabInfo = document.createElement('div')
    cTabInfo.classList.add('dialog-menu__ctab')

    _wrap01.appendChild(cTabInfo)

    UI_Element_Bound.appendChild(_wrap01)
    UI_Element_Bound.appendChild(_wrap02)

    /** ... */

    let lblOnline = document.createElement('span')
    lblOnline.classList.add('grv_watch__dialog-online')

    let vHistory = document.createElement('span')
    vHistory.classList.add('grv_watch__dialog-title')
    let vHistoryLink = document.createElement('a')
    vHistoryLink.href = 'javascript:void(0);'
    vHistory.appendChild(vHistoryLink)

    let vLink = document.createElement('span')
    vLink.classList.add('dialog-menu_page-link--wrap')
    let btnLink = UIButton.create('')
    btnLink.classList.add('button__page-link')
    vLink.appendChild(btnLink)

    let __tool01 = document.createElement('div')
    __tool01.classList.add('dialog-menu__tools-item')

    let __tool02 = document.createElement('div')
    __tool02.classList.add('dialog-menu__tools-item')

    let __tool03 = document.createElement('div')
    __tool03.classList.add('dialog-menu__tools-item')

    let __tool04 = document.createElement('div')
    __tool04.classList.add('dialog-menu__tools-item')

    let __tool05 = document.createElement('div')
    __tool05.classList.add('dialog-menu__tools-item')

    _wrap02.appendChild(__tool01)
    _wrap02.appendChild(__tool02)

    let btnWindow = UIButton.create('')
    btnWindow.classList.add('grv_dialog-menu__button')
    btnWindow.classList.add('__window')

    let btnMenu = UIButton.create('')
    btnMenu.classList.add('grv_dialog-menu__button')
    btnMenu.classList.add('__menu')

    let btnEdit = UIButton.create(GRes.Button.Edit[Preferences.G_LOC])
    btnEdit.classList.add('grv_dialog-menu__button')
    btnEdit.classList.add('__edit')

    let btnZoomIn = UIButton.create(GRes.Button.ZoomIn[Preferences.G_LOC])
    btnZoomIn.classList.add('grv_dialog-menu__button')
    btnZoomIn.classList.add('__zoom-in')

    let btnZoomOut = UIButton.create(GRes.Button.ZoomOut[Preferences.G_LOC])
    btnZoomOut.classList.add('grv_dialog-menu__button')
    btnZoomOut.classList.add('__zoom-out')

    cTabInfo.appendChild(lblOnline)
    cTabInfo.appendChild(vHistory)
    cTabInfo.appendChild(vLink)

    __tool01.appendChild(btnWindow)
    __tool02.appendChild(btnMenu)
    __tool02.appendChild(menuOptons.element)

    btnEdit.onclick = function (e) {
      e.preventDefault()
      if (!canEdit) return

      UI_Events.emit('select', { target: this, type: 'edit' })
    }
    btnZoomIn.onclick = function (e) {
      e.preventDefault()
      UI_Events.emit('select', { target: this, type: 'zoomIn' })
    }
    btnZoomOut.onclick = function (e) {
      e.preventDefault()
      UI_Events.emit('select', { target: this, type: 'zoomOut' })
    }
    btnMenu.onclick = function (e) {
      e.preventDefault()
      menuOptons.toggle()
    }
    btnWindow.onclick = function (e) {
      e.preventDefault()
      UI_Events.emit('toggle', { target: this, type: 'leave' })
    }
    btnLink.onclick = function (e) {
      e.preventDefault()
      UI_Events.emit('pageopen', {
        target: this,
        url: _cPage.url,
        title: _cPage.title,
      })
    }
    btnHeaderBack.onclick = function (e) {
      e.preventDefault()
      UI_Events.emit('popto', { target: this })
    }

    menuOptons.add(btnEdit)
    menuOptons.add(btnZoomIn)
    menuOptons.add(btnZoomOut)

    UI_Element_Bound.setEditable = function (value) {
      canEdit = value === true

      if (canEdit) {
        if (btnEdit.parentNode !== menuOptons.element) {
          menuOptons.element.insertBefore(btnEdit, btnZoomIn)
        }
      } else {
        btnEdit.remove()
      }
    }

    UI_Element_Bound.setCurrentPage = function (url, title) {
      _cPage.url = url ? url : 'javascript:void(0);'
      _cPage.title = title ? title : '-'
      vHistoryLink.innerHTML =
        title.length > 29 ? title.substr(0, 28) + '...' : title
    }
    UI_Element_Bound.setOnline = function (online) {
      if (Number(online) === 1) {
        lblOnline.classList.remove('offline')
        lblOnline.classList.add('online')
      } else {
        lblOnline.classList.remove('online')
        lblOnline.classList.add('offline')
      }
    }
    UI_Element_Bound.setName = function (text) {
      lblHeaderName.innerHTML = text
    }

    return UI_Element_Bound
  }

  __constructor()
}
