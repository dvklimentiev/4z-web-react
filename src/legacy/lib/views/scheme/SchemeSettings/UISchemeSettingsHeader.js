import GRes from 'GRes'
import UIAvatarInputView from 'UIKit/AvatarInput'
import Preferences from 'Lib/preferences'

export default class UISchemeSettingsHeader {
  constructor(data, { editable = true } = {}) {
    let _bound = this
    _bound.element = document.createElement('div')
    _bound.element.classList.add('grv_watch__info-heading')
    _bound.vAvatar = new UIAvatarInputView()
    _bound.vAvatar.disable()

    let vAvatarWrap = document.createElement('div')
    vAvatarWrap.classList.add('grv_watch__avatar-wrap')

    let vNameWrap = document.createElement('div')
    vNameWrap.classList.add('grv_watch__info-wrap')

    let vName = document.createElement('div')
    vName.classList.add('grv_watch__info--name')

    _bound.vNameInput = document.createElement('input')
    _bound.vNameInput.classList.add('info-form__editable-field')
    _bound.vNameInput.classList.add('info-form__name')

    _bound.vNameInput.setAttribute('type', 'text')
    _bound.vNameInput.setAttribute(
      'placeholder',
      GRes.Fields.name.placeholder[Preferences.G_LOC],
    )
    _bound.vNameInput.setAttribute('name', 'name')

    _bound.vNameText = document.createElement('div')
    _bound.vNameText.classList.add('scheme-info-panel__name-text')

    vName.appendChild(editable === true ? _bound.vNameInput : _bound.vNameText)

    vNameWrap.appendChild(vName)
    vAvatarWrap.appendChild(_bound.vAvatar.element)

    _bound.element.appendChild(vAvatarWrap)
    _bound.element.appendChild(vNameWrap)

    if (data instanceof Object) _bound.setData(data)
  }
  setAvatar(name) {
    let _bound = this
    /** XXX Моковые данные */
    _bound.vAvatar.setData(name, null)
  }
  setData(data) {
    let _bound = this

    if (data instanceof Object && typeof data.name == 'string') {
      _bound.setAvatar(data.name)
      _bound.vNameInput.value = data.name
    } else {
      _bound.setAvatar(null)
      _bound.vNameInput.value = ''
    }

    _bound.vNameText.textContent = _bound.vNameInput.value
  }
  disable(e) {
    let _bound = this
    if (e) _bound.vNameInput.setAttribute('disabled', 'disabled')
    else _bound.vNameInput.removeAttribute('disabled')
  }
}
