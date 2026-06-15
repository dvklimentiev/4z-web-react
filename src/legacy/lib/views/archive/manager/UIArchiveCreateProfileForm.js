import GRes from 'GRes'
import UIPopupMenu from 'UIKit/PopupMenu'
import Preferences from 'Lib/preferences/index.js'
import { wrapNode } from '@/helpers/utils/index.js'

import UIUserFormView from 'UIKit/UserFormView/UIUserFormView.js'
import UIForm from 'UIKit/Form'
import UIButton from 'UIKit/Button'
import UIText from 'UIKit/Text'

import './index.scss'

export default class UIArchiveCreateProfileForm extends UIUserFormView {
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
    let inpParent = UIText.editText({ name: 'parent' })
    function ElementForm(data) {
      let UI_Elementbundle = UIForm.create({ name: 'SchemeProfileForm' })
      UI_Elementbundle.classList.add('sheme-profile--form')
      UI_Elementbundle.classList.add('_pv40')
      UI_Elementbundle.classList.add('form')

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

      const parent = document.createElement('div')
      parent.className = 'form-group'
      const parentInput = document.createElement('div')
      parentInput.className = 'parent-input'
      const parentLabel = document.createElement('label')
      parentLabel.textContent =
        GRes.Fields.parent.caption[Preferences.G_LOC] + ': '
      const parentTextInput = document.createElement('input')
      parentTextInput.value = ''
      parentTextInput.setAttribute('name', 'parent')
      parentTextInput.readOnly = true
      parentTextInput.type = 'text'
      const parentBtn = document.createElement('button')
      parentBtn.addEventListener('click', (e) => {
        e.preventDefault()
        parentTextInput.value = ''
        inpParent.setText('')
      })
      parentBtn.textContent = '✖'

      parentInput.appendChild(parentTextInput)
      parentInput.appendChild(parentBtn)
      parent.appendChild(parentLabel)
      parent.appendChild(parentInput)

      //   const nameGroup = document.createElement('div')
      //   nameGroup.className = 'form-group'
      //   const nameLabel = document.createElement('label')
      //   nameLabel.textContent = 'Наименование'
      //   const nameTextInput = document.createElement('div')
      //   nameTextInput.className = 'info-form__editable-field info-form__name'

      // let _fld00 = wrapNode([inpParent], 'grv-watch-setting-field')
      let _fld01 = wrapNode([lblName, inpName], 'form-group')
      let _fld02 = wrapNode([lblDescription, inpDescription], 'form-group')

      formBody.appendChild(parent)
      formBody.appendChild(_fld01)
      formBody.appendChild(_fld02)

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
        // inpParent.setText(data.parent ? data.parent : '')
        inpParent.setText(data.parent.id)
        parentTextInput.value = data.parent.name ?? ''
      }

      UI_Elementbundle.afterUpdate = function (e) {
        setTimeout(function () {
          GToast.showShortBottom(GRes.Form.update[Preferences.G_LOC])
          btnOk.loading(false)
        }, 100)
      }

      if (data) UI_Elementbundle.setData(data)
      return UI_Elementbundle
    }

    function _submit() {
      const { name, description } = UIForm.toObject(bundle.element)
      bundle.emit('update', { parent: inpParent.value, name, description })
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
