import UIActiveIndicator from './UIActiveIndicator.js'
import Preferences from 'Lib/preferences'
import GRes from 'GRes'
import './main.scss'

export default class UIRotateActivityIndicator extends UIActiveIndicator {
    constructor() {
      super(GRes.Equipment.indication.rotate[Preferences.G_LOC])
      let bundle = this
      bundle.element.classList.add('gwf_rotate-activity-indicator')
    }
    startAnimation() {
      this.show()
      this.element.classList.add('__rotate')
    }
    stopAnimation() {
      this.hide()
      this.element.classList.remove('__rotate')
    }
}