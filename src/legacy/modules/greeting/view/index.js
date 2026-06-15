import GRes from 'GRes'
import Preferences from 'Lib/preferences/index.js'

import { wrapNode } from '@/helpers/utils'

import UIWebViewForm from 'UIKit/WebViewForm/UIWebViewForm.js'
import UISwitch from 'UIKit/Switch'
import UIText from 'UIKit/Text'



export default class UIGreetingFormView extends UIWebViewForm {
  constructor() {
    super()
    let _bound = this

    let lblToGreet = UIText.Label({ caption: GRes.Greeting.show[Preferences.G_LOC] })
    lblToGreet.classList.add('__visible')

    _bound.inpToGreet = UISwitch.Switcher({ name: 'togreet' })
    let _footer = wrapNode([_bound.inpToGreet, lblToGreet], 'gwf_greeting-footer')
    _bound.footer.appendChild(_footer)

    _bound.inpToGreet.addEventListener('change', (e) => {
      _bound.emit('update', { togreet: _bound.inpToGreet.getChecked() })
    })
  }
  configure(data) {
    super.configure(data)
    let _bound = this
    _bound.inpToGreet.setChecked(data.togreet)
  }
}
