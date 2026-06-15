import GRes from 'GRes'

import UIUserFormView from 'UIKit/UserFormView/UIUserFormView.js'
import UIAvatarInputView from 'UIKit/AvatarInput'
import UIText from 'UIKit/Text'
import UITextEx from 'UIKit/TextEx' 
import UIButton from 'UIKit/Button'
import Preferences from 'Lib/preferences/index.js'
import UISwitch from "UIKit/Switch"
import UIForm from 'UIKit/Form'

import { wrapNode } from '@/helpers/utils'


export default class UIUserDetailView extends UIUserFormView {
  constructor(data) {
    super()
    let _bound = this
    let cProfile

    _bound.on('remove', function (e) {
      if (typeof _bound.onremove === 'function') _bound.onremove(e)
      /* ... */
    })
    _bound.on('update', function (e) {
      if (typeof _bound.onupdate === 'function') _bound.onupdate(e)
    })
    _bound.onupdate = function (e) {
      /* ... */
    }
    _bound.onremove = function (e) {
      /* ... */
    }
    _bound.element = new ElementForm(data)

    function ElementForm(data) {
      let UI_Element_Bound = UIForm.create({ name: 'userprofile', autocomplete: 'off' })
      UI_Element_Bound.classList.add('user-profile--form')
      UI_Element_Bound.classList.add('_pv40')

      let cIAvatar = new UIAvatarInputView({ name: 'avatar' })
      let lblName = UIText.Label({ caption: GRes.Fields.name.caption[Preferences.G_LOC] })
      let inpName = UIText.editName({ name: 'name', placeholder: GRes.Fields.name.placeholder[Preferences.G_LOC] })
      let lblJob = UIText.Label({ caption: GRes.Fields.job.caption[Preferences.G_LOC] })
      let inpJob = UIText.editText({ name: 'job', placeholder: GRes.Fields.job.placeholder[Preferences.G_LOC] })
      let lblMail = UIText.Label({ caption: GRes.Fields.mail.caption[Preferences.G_LOC] })
      let inpMail = UITextEx.editMail({
        name: 'email',
        placeholder: GRes.Fields.mail.placeholder[Preferences.G_LOC],
        disabled: 'disabled',
      })
      let lblCompany = UIText.Label({ caption: GRes.Fields.company.caption[Preferences.G_LOC] })
      let inpCompany = UIText.editText({ name: 'company', placeholder: GRes.Fields.company.placeholder[Preferences.G_LOC] })
      let lblPhone = UIText.Label({ caption: GRes.Fields.phone.caption[Preferences.G_LOC] })
      let inpPhone = UITextEx.editPhone({ name: 'phone', placeholder: GRes.Fields.phone.placeholder[Preferences.G_LOC] })
      let lblAdmin = UIText.Label({ caption: GRes.Fields.admin.caption[Preferences.G_LOC] })
      let inpAdmin = UISwitch.Switcher({ name: 'admin' })

      let inpPassw = UITextEx.editPassword({
        name: 'passwd',
        placeholder: GRes.Fields.password.placeholder[Preferences.G_LOC],
      })
      let inpRPassw = UIText.editPassword({
        name: 'rpasswd',
        placeholder: GRes.Fields.passwordagain.placeholder[Preferences.G_LOC],
      })

      let btnReject = UIButton.Cancel({ caption: GRes.Button.Cancel[Preferences.G_LOC] })
      let btnSave = UIButton.Ok({ caption: GRes.Button.Save[Preferences.G_LOC] })

      let btnDelete = UIButton.Delete({ caption: GRes.Operator.remove[Preferences.G_LOC] })

      btnDelete.addEventListener('click', function (e) {
        _bound.emit('remove', e)
      })

      inpName.afterUpdate = function (e) {
        if (e.state) showSuccess(this.parentNode, GRes.DB.onsave[Preferences.G_LOC])
      }
      cIAvatar.on('change', function (e) {
        _bound.emit('update', e)
      })
      inpName.addEventListener('change', function (e) {
        if (this.value == cProfile.name && this.value !== '') {
          resetError(this.parentNode)
          return true
        }
        if (this.value !== '') {
          cIAvatar.setName(this.value)
          _bound.emit('update', { data: cProfile, target: inpName })
        } else {
          showError(inpName.parentNode, GRes.Fields.name.empty[Preferences.G_LOC])
        }
      })
      inpJob.afterUpdate = function (e) {
        if (e.state) showSuccess(this.parentNode, GRes.DB.onsave[Preferences.G_LOC])
      }
      inpJob.addEventListener('change', function (e) {
        if (this.value == cProfile.job && this.value !== '') {
          resetError(this.parentNode)
          return true
        }
        _bound.emit('update', { data: cProfile, target: inpJob })
      })
      inpMail.afterUpdate = function (e) {
        if (e.state) showSuccess(this.parentNode, GRes.DB.onsave[Preferences.G_LOC])
        else if (!e.check) showError(this.parentNode, GRes.Fields.mail.exist[Preferences.G_LOC])
        else showError(this.parentNode, GRes.DB.error[Preferences.G_LOC])
      }
      inpMail.addEventListener('change', function (e) {
        if (this.value == cProfile.email && this.value !== '') {
          resetError(this.parentNode)
          return true
        }
        if (this.value == '') {
          showError(this.parentNode, GRes.Fields.mail.empty[Preferences.G_LOC])
          return false
        }
        if (!isMail(this.value)) return false
        _bound.emit('update', { data: cProfile, target: inpMail })
      })
      inpCompany.afterUpdate = function (e) {
        if (e.state) showSuccess(this.parentNode, GRes.DB.onsave[Preferences.G_LOC])
      }
      inpCompany.addEventListener('change', function (e) {
        if (this.value == cProfile.company && this.value !== '') {
          resetError(this.parentNode)
          return true
        }
        _bound.emit('update', { data: cProfile, target: inpCompany })
      })
      inpPhone.afterUpdate = function (e) {
        if (e.state) showSuccess(this.parentNode, GRes.DB.onsave[Preferences.G_LOC])
        else if (!e.check) showError(this.parentNode, GRes.Fields.phone.exist[Preferences.G_LOC])
        else showError(this.parentNode, GRes.DB.error[Preferences.G_LOC])
      }
      inpPhone.addEventListener('change', function (e) {
        if (refinePhone(this.value) == cProfile.phone && this.value !== '') {
          resetError(this.parentNode)
          return true
        }
        if (this.value == '') {
          showError(this.parentNode, GRes.Fields.phone.empty[Preferences.G_LOC])
          return false
        }
        this.value = refinePhone(this.value)
        if (!isPhone(this.value)) return false
        _bound.emit('update', { data: cProfile, target: inpPhone })
      })
      inpAdmin.afterUpdate = function (e) {
        if (e.state) showSuccess(this.parentNode, GRes.DB.onsave[Preferences.G_LOC])
      }
      inpAdmin.addEventListener('change', function (e) {
        inpAdmin.value = inpAdmin.getChecked() ? 1 : 0
        _bound.emit('update', { data: cProfile, target: inpAdmin })
      })
      inpRPassw.addEventListener('change', function (e) {
        passwdValidate(inpPassw, inpRPassw)
      })
      btnSave.addEventListener('click', function (e) {
        if (passwdValidate(inpPassw, inpRPassw)) {
          _bound.emit('passwordchange', { data: cProfile, target: inpPassw })
          fldPasswSet.classList.toggle('__active')
        }
      })
      btnReject.addEventListener('click', function (e) {
        fldPasswSet.classList.toggle('__active')
      })

      let formHeader = document.createElement('div')
      formHeader.classList.add('grv-watch-form-header')
      UI_Element_Bound.appendChild(formHeader)
      let _title = document.createElement('h3')
      _title.classList.add('grv-watch__settings--h3')
      //_title.innerHTML = GRes.Setting.userprofile.caption[Preferences.G_LOC]
      formHeader.appendChild(_title)

      let formBody = document.createElement('div')
      formBody.classList.add('grv-watch-form-body')
      UI_Element_Bound.appendChild(formBody)

      let inpNameWrap = wrapNode([lblName, inpName], 'grv-watch-setting-field')
      let inpAvatarWrap = wrapNode([cIAvatar.element], 'grv-watch-setting-field')
      let inpJobWrap = wrapNode([lblJob, inpJob], 'grv-watch-setting-field')
      let inpMailWrap = wrapNode([lblMail, inpMail], 'grv-watch-setting-field')
      let inpCompanyWrap = wrapNode([lblCompany, inpCompany], 'grv-watch-setting-field')
      let inpPhoneWrap = wrapNode([lblPhone, inpPhone], 'grv-watch-setting-field')
      let inpAdminWrap = wrapNode([lblAdmin, inpAdmin], 'grv-watch-setting-field')

      let btnShowPswd = document.createElement('button')
      btnShowPswd.classList.add('grv-watch-text-button')
      btnShowPswd.innerHTML = GRes.Button.ChangePassword[Preferences.G_LOC]
      btnShowPswd.setAttribute('type', 'button')
      btnShowPswd.onclick = function (e) {
        fldPasswSet.classList.toggle('__active')
      }
      let fldPasswSet = document.createElement('div')
      fldPasswSet.classList.add('grv-watch-setting-passwd')

      let lblPasswSet = document.createElement('label')
      lblPasswSet.classList.add('grv-watch-setting-label')
      lblPasswSet.innerHTML = GRes.Button.ChangePassword[Preferences.G_LOC]

      let inpBtnShowWrap = wrapNode([btnShowPswd], 'grv-watch-setting-field')
      let inpPasswWrap = wrapNode([inpPassw], 'grv-watch-setting-field')
      let inpRPasswWrap = wrapNode([inpRPassw], 'grv-watch-setting-field')

      fldPasswSet.appendChild(lblPasswSet)
      fldPasswSet.appendChild(inpPasswWrap)
      fldPasswSet.appendChild(inpRPasswWrap)
      fldPasswSet.appendChild(btnSave)
      fldPasswSet.appendChild(btnReject)

      let inpBtnDelete = document.createElement('div')
      inpBtnDelete.classList.add('grv-watch-setting-field')
      inpBtnDelete.appendChild(btnDelete)

      formBody.appendChild(inpAvatarWrap)
      formBody.appendChild(inpNameWrap)
      formBody.appendChild(inpJobWrap)
      formBody.appendChild(inpMailWrap)
      formBody.appendChild(inpCompanyWrap)
      formBody.appendChild(inpPhoneWrap)
      formBody.appendChild(inpAdminWrap)
      formBody.appendChild(inpBtnShowWrap)
      formBody.appendChild(fldPasswSet)
      formBody.appendChild(inpBtnDelete)

      UI_Element_Bound.setData = function (user) {
        if (user.avatar) cIAvatar.setAvatar(user.avatar)
        else cIAvatar.setName(user.name)

        cProfile = user
        let cMySelf = true

        inpName.setText(user.name)
        inpAdmin.setChecked(parseInt(user.admin))
        inpJob.setText(user.job)
        inpCompany.setText(user.company)
        inpMail.setText(user.email)
        inpPhone.setText(user.phone)
        //iAvatar.setName(user.name)

        if (cMySelf) {
          inpAdminWrap.classList.add('__hidden')
          inpBtnDelete.classList.add('__hidden')
        } else {
          inpAdminWrap.classList.remove('__hidden')
          inpBtnDelete.classList.remove('__hidden')
        }
      }

      if (data) UI_Element_Bound.setData(data)
      return UI_Element_Bound
    }
  }
  setDataForm(data) {
    this.element.setData(data)
  }
}
