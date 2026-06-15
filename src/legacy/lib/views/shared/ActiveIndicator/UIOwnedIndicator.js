import UIActiveIndicator from './UIActiveIndicator.js'
import Preferences from 'Lib/preferences'
import GRes from 'GRes'
import './main.scss'

export default class UIOwnedIndicator extends UIActiveIndicator {
    constructor() {
        super(GRes.Equipment.indication.owned[Preferences.G_LOC])
        let bundle = this
        bundle.element.classList.add('gwf_owned-indicator')
    }
}