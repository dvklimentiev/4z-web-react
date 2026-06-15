import Preferences from 'Lib/preferences/index.js' 
import './main.scss' 

export default class UIReduceDialogView {
  constructor() {
    var bound = this
    bound.element = createElement()
    bound.onclose = null
    bound.onupgrade = null
    bound.onorders = null

    Object.seal(bound)

    function createElement() {
      let element = document.createElement('div')
      element.classList.add('reduce-mode--dialog')

      let body = document.createElement('p')
      body.classList.add('text-body')

      element.lblTitle = document.createElement('span')
      element.lblTitle.classList.add('title--span')

      element.message = document.createElement('span')
      element.message.classList.add('message--span')

      let btnClose = document.createElement('a')
      btnClose.classList.add('close--button')
      btnClose.innerText = GRes.Upgrade.buttons.close[Preferences.G_LOC]

      let btnManagement = document.createElement('a')
      btnManagement.classList.add('management--button')
      btnManagement.innerText = GRes.Upgrade.buttons.management[Preferences.G_LOC]

      element.btnUpgrade = document.createElement('a')
      element.btnUpgrade.classList.add('check--button')

      body.appendChild(element.lblTitle)
      body.appendChild(element.message)

      element.appendChild(btnClose)
      element.appendChild(body)

      element.appendChild(element.btnUpgrade)
      element.appendChild(btnManagement)

      element.btnUpgrade.addEventListener('click', () => {
        if (typeof bound.onupgrade === 'function') bound.onupgrade(bound)
      })
      btnClose.addEventListener('click', () => {
        if (typeof bound.onclose === 'function') bound.onclose(bound)
      })
      btnManagement.addEventListener('click', () => {
        if (typeof bound.onorders === 'function') bound.onorders(bound)
      })

      return element
    }
  }
  setData(lic) {
    let element = this.element
    let days = new NounWithNums(GRes.Units.dayWithNum[Preferences.G_LOC])

    element.lblTitle.innerText = GRes.Upgrade.captions.upgrade[Preferences.G_LOC]
    switch (true) {
      case lic.type == 'TRIAL':
        element.message.innerText = GRes.Upgrade.messages.trial[Preferences.G_LOC]
          .replace('%i', lic.expires_day)
          .replace('%s', days.getNoun(lic.expires_day))
        element.btnUpgrade.innerText = GRes.Upgrade.buttons.renew[Preferences.G_LOC]
        break
      case lic.active && lic.type == 'PROF':
        element.message.innerText = GRes.Upgrade.messages.renew[Preferences.G_LOC]
          .replace('%i', lic.expires_day)
          .replace('%s', days.getNoun(lic.expires_day))
        element.btnUpgrade.innerText = GRes.Upgrade.buttons.renew[Preferences.G_LOC]
        break
      case !lic.active && lic.type == 'PROF':
        element.message.innerText = GRes.Upgrade.messages.pay[Preferences.G_LOC]
        element.btnUpgrade.innerText = GRes.Upgrade.buttons.pay[Preferences.G_LOC]
        break
      case lic.type == 'FREE':
      default:
        element.message.innerText = GRes.Upgrade.messages.reduce[Preferences.G_LOC]
        element.btnUpgrade.innerText = GRes.Upgrade.buttons.enroll[Preferences.G_LOC]
        break
    }
  }
  remove() {
    if (this.element instanceof HTMLElement) this.element.remove()
  }
  close() {
    if (typeof this.onclose === 'function') this.onclose(this)
  }
  show() {
    if (this.element instanceof HTMLElement)
      this.element.style.display = 'block'
  }
  hide() {
    if (this.element instanceof HTMLElement) this.element.style.display = 'none'
  }
}
