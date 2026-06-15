import UIView from "UIKit/View"
import GRes from 'GRes'
import Preferences from 'Lib/preferences/index.js'

export default class UIEquipmentSplashScren extends UIView {
  //createDialogClearForm
  constructor() {
    super()
    let bound = this
    bound.element = document.createElement('div')
    bound.element.classList.add('grv-watch__dialog-clear')

    let wrap = document.createElement('div')
    wrap.classList.add('objects-box-empty-iage--wrap')
    let clearTextP = document.createElement('p')
    clearTextP.innerHTML = GRes.Info.equipments[Preferences.G_LOC]

    let imgSpalsh = document.createElement('div')
    imgSpalsh.classList.add('equipment-box--empty-image')

    wrap.appendChild(imgSpalsh)
    wrap.appendChild(clearTextP)

    bound.element.appendChild(wrap)
  }
  hide() {
    this.element.classList.remove('__enable')
  }
  show() {
    this.element.classList.add('__enable')
  }
}
