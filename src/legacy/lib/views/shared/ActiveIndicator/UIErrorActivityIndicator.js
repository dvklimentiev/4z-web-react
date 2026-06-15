import UIActiveIndicator from './UIActiveIndicator.js'
import Preferences from 'Lib/preferences'
import GRes from 'GRes'
import './main.scss'

export default class UIErrorActivityIndicator extends UIActiveIndicator {
    constructor() {
      super(GRes.Equipment.indication.error[Preferences.G_LOC])
      let bundle = this
      bundle.element.classList.add('gwf_error-activity-indicator')
    }
}