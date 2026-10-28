import GRes from 'GRes'

import UIView from 'UIKit/View'
import UIField from 'UIKit/Field'
import Preferences from 'Lib/preferences'

import UISchemeSettingsHeader from './UISchemeSettingsHeader.js'
import { GDate } from '@/helpers/ui'

import commentImg from '@/assets/img/general/icon-comment.png'
import timeImg from '@/assets/img/general/icon-time.png'
import peopleImg from '@/assets/img/general/icon-people.png'
import mailImg from '@/assets/img/general/icon-mail.png'
import leadImg from '@/assets/img/general/icon-lead.png'
import starImg from '@/assets/img/general/icon-star.png'

export default class UISchemeSettings extends UIView {
  constructor(data, { editable = true } = {}) {
    super()
    const canEdit = editable === true
    let bundle = this
    bundle.element = new ElementForm()
    bundle.onchange = function (data) {
      /* ... */
    }
    bundle.on('change', function (data) {
      if (typeof bundle.onchange === 'function') bundle.onchange(data)
    })
    bundle.on('command', function (data) {
      if (typeof bundle.oncommand === 'function') bundle.oncommand(data)
    })

    function ElementForm() {
      let innerData
      let element = document.createElement('form')
      element.classList.add('chat-info--form')

      element.setAttribute('action', 'javascript:void(0);')
      element.setAttribute('method', 'post')
      element.setAttribute('name', 'objectDetail')

      let vFormContainer = document.createElement('div')
      vFormContainer.classList.add('chat-info')

      let fSetReduce = new UIRightPanelFieldSet()
      let fSetMain = new UIRightPanelFieldSet()

      let fSetMeta = new UIRightPanelFieldSet()
      let fSetAuthor = new UIRightPanelFieldSet()

      vFormContainer.appendChild(fSetMain)
      vFormContainer.appendChild(fSetMeta)
      vFormContainer.appendChild(fSetAuthor)

      vFormContainer.appendChild(fSetReduce)

      let vFormHead = new UISchemeSettingsHeader(undefined, {
        editable: canEdit,
      })

      let infoDescription = new UIField({
        name: 'description',
        type: canEdit ? 'textarea' : 'info',
        icon: commentImg,
        caption: GRes.Fields.comment.caption[Preferences.G_LOC],
        placeholder: GRes.Fields.comment.placeholder[Preferences.G_LOC],
      })

      if (!canEdit) {
        infoDescription.addStyle('scheme-info-panel__description-text')
      }

      let infoCreate = new UIField({
        name: 'create',
        type: 'info',
        icon: timeImg,
        caption: GRes.Fields.create.caption[Preferences.G_LOC],
        placeholder: '',
      })
      let infoUpdate = new UIField({
        name: 'update',
        type: 'info',
        icon: timeImg,
        caption: GRes.Fields.update.caption[Preferences.G_LOC],
        placeholder: '',
      })
      let infoAuthorName = new UIField({
        name: 'author_name',
        type: 'info',
        icon: peopleImg,
        caption: GRes.Fields.author.caption[Preferences.G_LOC],
        placeholder: GRes.Fields.author.placeholder[Preferences.G_LOC],
      })
      let infoAuthorEmail = new UIField({
        name: 'author_email',
        type: 'info',
        icon: mailImg,
        caption: '',
        placeholder: GRes.Fields.mail.placeholder[Preferences.G_LOC],
      })
      let infoAuthorJob = new UIField({
        name: 'author_job',
        type: 'info',
        icon: leadImg,
        caption: '',
        placeholder: GRes.Fields.job.placeholder[Preferences.G_LOC],
      })

      let infoLicenseReduce = new UIField({
        name: 'reduce',
        type: 'info',
        icon: starImg,
        caption: GRes.Visitor.license.reduce[Preferences.G_LOC],
      })
      infoLicenseReduce.addStyle('info-license--reduce')

      fSetReduce.appendChild(infoLicenseReduce.element)
      fSetMain.appendChild(vFormHead.element)
      fSetMain.appendChild(infoDescription.element)

      fSetMeta.appendChild(infoCreate.element)
      fSetMeta.appendChild(infoUpdate.element)

      fSetAuthor.appendChild(infoAuthorName.element)
      fSetAuthor.appendChild(infoAuthorEmail.element)
      fSetAuthor.appendChild(infoAuthorJob.element)

      element.appendChild(vFormContainer)

      element.setData = function (data) {
        innerData = data
        vFormHead.setData(data)

        if (typeof data.description == 'string')
          infoDescription.setValue(data.description)
        else infoDescription.setValue('')

        if (data.create)
          infoCreate.setValue(GDate.formatDateTime(new Date(data.create)))
        else infoCreate.setValue('')
        if (data.update)
          infoUpdate.setValue(GDate.formatDateTime(new Date(data.update)))
        else infoUpdate.setValue('')

        if (typeof data.author_name == 'string')
          infoAuthorName.setValue(data.author_name)
        else infoAuthorName.setValue('')
        if (typeof data.author_email == 'string')
          infoAuthorEmail.setValue(data.author_email)
        else infoAuthorEmail.setValue('')
        if (typeof data.author_job == 'string')
          infoAuthorJob.setValue(data.author_job)
        else infoAuthorJob.setValue('')
      }

      element.configureReduce = function (data) {
        if (data) {
          infoLicenseReduce.setValue(
            GRes.Visitor.license.reduce_value[Preferences.G_LOC],
          )
        } else {
          //
        }
      }

      element.onchange = function (e) {
        if (!canEdit || !innerData) return false
        let key = e.target.getAttribute('name')
        let val = e.target.value
        let _data = { target: this, attr: new Object() }
        _data.attr[key] = val
        bundle.emit('update', _data)
      }

      function configure() {
        //
      }

      configure()

      if (data instanceof Object) element.setData(data)
      return element
    }
    function UIRightPanelFieldSet() {
      let element = document.createElement('div')
      element.classList.add('chat-info--field-set')
      element.hide = function () {
        element.classList.add('__unvisible')
      }
      element.show = function () {
        if (element.classList.contains('__unvisible'))
          element.classList.remove('__unvisible')
      }
      return element
    }
    if (data) bundle.setData(data)
  }
  setData(data) {
    let bundle = this
    bundle.element.setData(data)
  }
  configureReduce(data) {
    let bundle = this
    bundle.element.configureReduce(data)
  }
}
