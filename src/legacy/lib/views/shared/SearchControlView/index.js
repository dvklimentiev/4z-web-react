import GRes from 'GRes'
import UIView from 'UIKit/View'
import Preferences from 'Lib/preferences'
import './main.scss'

export default class UISearchControlView extends UIView {
  constructor() {
    super()
    let bundle = this
    bundle.on('search', (val) => {
      if (typeof bundle.onsearch == 'function') bundle.onsearch(val)
    })
    bundle.on('change', (val) => {
      if (typeof bundle.onchange == 'function') bundle.onchange(val)
    })
    bundle.on('cancel', (val) => {
      if (typeof bundle.oncancel == 'function') bundle.oncancel()
    })

    bundle.element = document.createElement('form')
    bundle.element.classList.add('search')
    bundle.element.classList.add('search--block')
    bundle.element.setAttribute('action', 'javascript:void(0);')

    let btnSrch = document.createElement('button')
    btnSrch.setAttribute('type', 'button')
    btnSrch.classList.add('search__btn')

    let inptSrch = document.createElement('input')
    inptSrch.setAttribute('type', 'text')
    inptSrch.setAttribute(
      'placeholder',
      GRes.Fields.search.placeholder[Preferences.G_LOC]
    )
    inptSrch.classList.add('search__input')

    let btnCancel = document.createElement('button')
    btnCancel.setAttribute('type', 'button')
    btnCancel.classList.add('search_cancel__btn')

    btnSrch.addEventListener('click', function () {
      bundle.emit('search', inptSrch.value)
    })

    btnCancel.addEventListener('click', function () {
      inptSrch.value = ''
      bundle.emit('cancel', null)
    })

    inptSrch.addEventListener('keyup', function (e) {
      //key: "Enter", charCode: 0, keyCode: 13
      if (e && e.key == 'Enter') {
        bundle.emit('search', inptSrch.value)
      } else {
        bundle.emit('change', inptSrch.value)
      }
    })

    bundle.element.appendChild(btnSrch)
    bundle.element.appendChild(inptSrch)
    bundle.element.appendChild(btnCancel)
  }
}
