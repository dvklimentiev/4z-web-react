import GRes from 'GRes'
import Preferences from 'Lib/preferences/index.js'
import { wrapNode } from '@/helpers/utils/index.js'

import UIUserFormView from 'UIKit/UserFormView/UIUserFormView.js'
import UIForm from 'UIKit/Form'
import UIButton from 'UIKit/Button'
import UIText from 'UIKit/Text'

export default class UIArchiveProfileForm extends UIUserFormView {
  constructor(data) {
    super()
    let bundle = this
    bundle.on('update', function (e) {
      if (typeof bundle.onupdate === 'function') bundle.onupdate(e)
    })
    bundle.onupdate = function (e) {
      /* ... */
    }
    bundle.element = new ElementForm(data)
    function ElementForm(data) {
      let UI_Elementbundle = UIForm.create({ name: 'SchemeProfileForm' })
      UI_Elementbundle.classList.add('sheme-profile--form')
      UI_Elementbundle.classList.add('_pv40')

      let formHeader = document.createElement('div')
      formHeader.classList.add('grv-watch-form-header')
      UI_Elementbundle.appendChild(formHeader)
      let _title = document.createElement('h3')
      _title.classList.add('grv-watch__settings--h3')
      formHeader.appendChild(_title)

      let formBody = document.createElement('div')
      formBody.classList.add('grv-watch-form-body')

      UI_Elementbundle.appendChild(formBody)

      let formFooter = document.createElement('div')
      formFooter.classList.add('grv-watch-form-footer')

      UI_Elementbundle.appendChild(formFooter)

      let lblName = UIText.Label({
        caption: GRes.Fields.title.caption[Preferences.G_LOC] + ': ',
      })
      let inpName = UIText.editText({ name: 'name' })

      let lblDescription = UIText.Label({
        caption: GRes.Fields.description.caption[Preferences.G_LOC] + ': ',
      })
      let inpDescription = UIText.editTextArea({ name: 'description' })

      let _fld00 = wrapNode([lblName, inpName], 'grv-watch-setting-field')
      let _fld01 = wrapNode(
        [lblDescription, inpDescription],
        'grv-watch-setting-field'
      )

      formBody.appendChild(_fld00)
      formBody.appendChild(_fld01)

      let btnOk = UIButton.Ok({ caption: GRes.Button.Save[Preferences.G_LOC] })

      btnOk.addEventListener('click', (e) => {
        e.preventDefault()
        btnOk.loading(true)
        _submit()
        return false
      })

      formFooter.appendChild(btnOk)

      UI_Elementbundle.setData = function (data) {
        if (!data) return
        inpName.setText(data.name ? data.name : '')
        inpDescription.setText(data.description ? data.description : '')
      }

      UI_Elementbundle.afterUpdate = function (e) {
        setTimeout(function () {
          GToast.showShortBottom(GRes.Form.update[Preferences.G_LOC])
          btnOk.loading(false)
        }, 100)
      }

      //UI_Elementbundle.addEventListener("change", e => {
      //	_submit()
      //})

      if (data) UI_Elementbundle.setData(data)
      return UI_Elementbundle
    }

    function _submit() {
      bundle.emit('update', UIForm.toObject(bundle.element))
    }
  }
  setDataForm(data) {
    let bundle = this
    bundle.element.setData(data)
  }
  afterUpdate(e) {
    let bundle = this
    bundle.element.afterUpdate(e)
  }
}
