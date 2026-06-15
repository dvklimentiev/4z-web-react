import GRes from 'GRes'
import UIButton from 'UIKit/Button'
import Preferences from 'Lib/preferences/index.js'
import EventEmitter from '@/lib/dispatcher/EventEmitter.js'

export default class UIUnLicenseView {
  constructor(intro) {
    let UI_Bound = this
    let UI_Events = new EventEmitter()

    UI_Bound.on = function (event, listener) {
      UI_Events.on(event, listener)
    }
    UI_Bound.on('purchase', function (e) {
      if (typeof UI_Bound.onpurchase === 'function') UI_Bound.onpurchase(e)
    })
    UI_Bound.on('skip', function (e) {
      if (typeof UI_Bound.onskip === 'function') UI_Bound.onskip(e)
    })

    UI_Bound.element = new ElementForm(intro)

    function ElementForm(intro) {
      let UI_Element_Bound = document.createElement('div')
      UI_Element_Bound.classList.add('grv-watch__dialog--license-free')

      let _intro = document.createElement('div')
      _intro.classList.add('grv-watch__licfree-intro')
      _intro.innerHTML = intro

      let _foot = document.createElement('div')
      _foot.classList.add('grv-watch__licfree-foot')

      let _btnPurchase = UIButton.Ok({ caption: GRes.Button.Purchase[Preferences.G_LOC] })
      let _btnSkip = UIButton.Cancel({ caption: GRes.Button.Skip[Preferences.G_LOC] })

      _btnPurchase.onclick = function (e) {
        UI_Events.emit('purchase', e)
      }
      _btnSkip.onclick = function (e) {
        UI_Events.emit('skip', e)
      }

      _foot.appendChild(_btnPurchase)
      _foot.appendChild(_btnSkip)

      _intro.appendChild(_foot)

      UI_Element_Bound.appendChild(_intro)

      return UI_Element_Bound
    }
  }
}
