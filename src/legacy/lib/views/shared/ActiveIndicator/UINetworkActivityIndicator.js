import UIActiveIndicator from './UIActiveIndicator.js'
import Preferences from 'Lib/preferences'
import GRes from 'GRes'

import './main.scss'

export default class UINetworkActivityIndicator extends UIActiveIndicator {
    constructor() {
      super(GRes.Equipment.indication.connected[Preferences.G_LOC])
      let bundle = this
      bundle.element.classList.add('gwf_network-activity-indicator')
    }
}