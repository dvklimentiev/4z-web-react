import GRes from 'GRes'
import UIView from "UIKit/View"
import UIIndicatorsPanelView from 'UIKit/IndicatorsPanelView'
import UIButton from 'UIKit/Button'
import UINetworkActivityIndicator from 'UIKit/ActiveIndicator/UINetworkActivityIndicator.js'
import UIErrorActivityIndicator from 'UIKit/ActiveIndicator/UIErrorActivityIndicator.js'
import UIScheduleActivityIndicator from 'UIKit/ActiveIndicator/UIScheduleActivityIndicator.js'
import Preferences from 'Lib/preferences'
import UIRotateActivityIndicator from 'UIKit/ActiveIndicator/UIRotateActivityIndicator.js'
import UIOptionsMenuView from '../OptionsMenuView/index.js'

import './main.scss'

export default class UITopHeaderView extends UIView {
  constructor() {
    super()
    let bound = this
    bound.element = new Element()
    bound.tabs = {}

    bound.onselect = function (e) {
      /* ... */
    }
    bound.on('select', function (e) {
      if (typeof bound.onselect === 'function') bound.onselect(e)
    })

    function Element() {
      let element = document.createElement('div')
      element.classList.add('gwf__object-ctrl--panel')

      let _wrap01 = document.createElement('div')
      _wrap01.classList.add('dialog-menu__item-wrap')
      _wrap01.classList.add('__wrap01')

      let _wrap02 = document.createElement('div')
      _wrap02.classList.add('dialog-menu__item-wrap')
      _wrap02.classList.add('__wrap02')

      let _wrap03 = document.createElement('div')
      _wrap03.classList.add('dialog-menu__item-wrap')
      _wrap03.classList.add('__wrap03')

      element.appendChild(_wrap01)
      element.appendChild(_wrap02)
      element.appendChild(_wrap03)

      let viewHeader = document.createElement('div')
      viewHeader.classList.add('dialog-menu__header')

      let btnHeaderBack = document.createElement('div')
      btnHeaderBack.classList.add('object-menu-button-back')

      let lblHeaderName = document.createElement('div')
      lblHeaderName.classList.add('dialog-menu__header--name')

      viewHeader.appendChild(btnHeaderBack)
      viewHeader.appendChild(lblHeaderName)
      _wrap01.appendChild(viewHeader)

      let indication = new UIIndicatorsPanelView()

      indication.add('network', new UINetworkActivityIndicator())
      indication.add('error', new UIErrorActivityIndicator())
      indication.add('schedule', new UIScheduleActivityIndicator())
      indication.add('rotate', new UIRotateActivityIndicator())

      _wrap02.addSubView(indication)

      let menuOptons = new UIOptionsMenuView()
      let btnEdit = UIButton.create(GRes.Button.Edit[Preferences.G_LOC])
      btnEdit.classList.add('grv_dialog-menu__button')
      btnEdit.classList.add('__edit')
      menuOptons.add(btnEdit)

      let __tool01 = document.createElement('div')
      __tool01.classList.add('dialog-menu__tools-item')

      let __tool02 = document.createElement('div')
      __tool02.classList.add('dialog-menu__tools-item')

      let btnWindow = UIButton.create('')
      btnWindow.classList.add('grv_dialog-menu__button')
      btnWindow.classList.add('__window')

      let btnMenu = UIButton.create('')
      btnMenu.classList.add('grv_dialog-menu__button')
      btnMenu.classList.add('__menu')

      __tool01.appendChild(btnWindow)
      __tool02.appendChild(btnMenu)
      __tool02.appendChild(menuOptons.element)

      _wrap03.appendChild(__tool01)
      _wrap03.appendChild(__tool02)

      btnEdit.onclick = function (e) {
        e.preventDefault()
        UI_Events.emit('select', { target: bound, type: 'edit' })
      }

      btnMenu.onclick = function (e) {
        e.preventDefault()
        menuOptons.toggle()
      }
      btnWindow.onclick = function (e) {
        e.preventDefault()
        bound.emit('toggle', { target: bound, type: 'leave' })
      }
      btnHeaderBack.onclick = function (e) {
        e.preventDefault()
        bound.emit('popto', { target: bound })
      }
      element.setOnline = function (b) {
        indication.publish(
          'network',
          Boolean(b) ? UIActiveIndicator.STATE_ENABLE : UIActiveIndicator.STATE_DISABLE,
        )
      }
      element.setError = function (b) {
        indication.publish(
          'error',
          Boolean(b) ? UIActiveIndicator.STATE_ENABLE : UIActiveIndicator.STATE_DISABLE,
        )
      }
      //"schedule"		//new UIScheduleActivityIndicator()
      //"rotate" 		//new UIRotateActivityIndicator()
      element.publish = (tag, val) => {
        if (typeof arguments[2] == 'number') indication.publish(tag, val, arguments[2])
        else indication.publish(tag, val)
      }
      element.setName = function (text) {
        lblHeaderName.innerHTML = text
      }

      return element
    }
  }

  get caption() {
    return null
  }
  set caption(text) {
    this.element.setName(text)
  }
  get online() {
    return null
  }
  set online(b) {
    this.element.setOnline(b)
  }
  get error() {
    return null
  }
  set error(b) {
    this.element.setError(b)
  }
  publish(tag, val) {
    this.element.publish(tag, val, typeof arguments[2] == 'number' ? arguments[2] : null)
  }
}
