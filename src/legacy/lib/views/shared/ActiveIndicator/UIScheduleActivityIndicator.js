import UIActiveIndicator from './UIActiveIndicator.js'
import Preferences from 'Lib/preferences'
import GRes from 'GRes'
import './main.scss'

export default class UIScheduleActivityIndicator extends UIActiveIndicator {
    constructor() {
      super(GRes.Equipment.indication.schedule[Preferences.G_LOC])
      let bundle = this
      bundle.element.classList.add('gwf_schedule-activity-indicator')
    }
  }