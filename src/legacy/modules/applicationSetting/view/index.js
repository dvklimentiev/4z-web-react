import GRes from 'GRes'
import UIUserFormView from 'UIKit/UserFormView/UIUserFormView.js'
import UIText from 'UIKit/Text' 
import UITextEx  from 'UIKit/TextEx'
import UISwitch from 'UIKit/Switch'
import UIForm from 'UIKit/Form'
import Preferences from 'Lib/preferences'

import { wrapNode } from '@/helpers/utils/index.js'

export default class UIApplicationSettingView extends UIUserFormView {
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
    bundle.configure = function (data) {
      bundle.element.setData(data)
    }
    bundle.afterUpdate = function (e) {
      bundle.element.afterUpdate(e)
    }
    function ElementForm(data) {
      let UI_Elementbundle = UIForm.create({ name: 'AppSetting' })

      let formHeader = document.createElement('div')
      formHeader.classList.add('grv-watch-form-header')
      UI_Elementbundle.appendChild(formHeader)
      let _title = document.createElement('h3')
      _title.classList.add('grv-watch__settings--h3')
      _title.innerHTML = GRes.Setting.application.caption[Preferences.G_LOC]
      formHeader.appendChild(_title)

      let formBody = document.createElement('div')
      formBody.classList.add('grv-watch-form-body')
      UI_Elementbundle.appendChild(formBody)

      let formFooter = document.createElement('div')
      formFooter.classList.add('grv-watch-form-footer')

      UI_Elementbundle.appendChild(formFooter)

      let lblLanguage = UIText.Label({ caption: GRes.AppSettings.language.name[Preferences.G_LOC] })
      let inpLanguage = UISwitch.Select({ name: 'language' }).setData(GRes.AppSettings.language.values)

      let lblTimeZone = UIText.Label({ caption: GRes.AppSettings.timezone.name[Preferences.G_LOC] })
      let inpTimeZone = UISwitch.Select({ name: 'timezone' }).setData(GRes.AppSettings.timezone.values)

      let lblVisitorClear = UIText.Label({ caption: GRes.AppSettings.visitorclear.name[Preferences.G_LOC] })
      let inpVisitorClear = UISwitch.Switcher({ name: 'visitorclear' })

      let lblDialogClear = UIText.Label({ caption: GRes.AppSettings.dialogclear.name[Preferences.G_LOC] })
      let inpDialogClear = UISwitch.Switcher({ name: 'dialogclear' })

      let lblCurrentInterrupt = UIText.Label({ caption: GRes.AppSettings.currentinterrupt.name[Preferences.G_LOC] })
      let inpCurrentInterrupt = UISwitch.Switcher({ name: 'currentinterrupt' })

      let lblNoticeSound = UIText.Label({ caption: GRes.AppSettings.noticesound.name[Preferences.G_LOC] })
      let inpNoticeSound = UISwitch.Switcher({ name: 'noticesound' })

      let lblNoticeAccept = UIText.Label({ caption: GRes.AppSettings.noticeaccept.name[Preferences.G_LOC] })
      let inpNoticeAccept = UISwitch.Switcher({ name: 'noticeaccept' })

      let lblMessageSound = UIText.Label({ caption: GRes.AppSettings.messagesound.name[Preferences.G_LOC] })
      let inpMessageSound = UISwitch.Switcher({ name: 'messagesound' })
      let lblAppNotice = UIText.Label({ caption: GRes.AppSettings.appnotice.name[Preferences.G_LOC] })
      let inpAppNotice = UISwitch.Switcher({ name: 'appnotice' })

      let lblNotice = UIText.Label({ caption: GRes.AppSettings.notice.name[Preferences.G_LOC] })
      let inpNotice = UISwitch.Switcher({ name: 'notice' })

      let lblToGreet = UIText.Label({ caption: GRes.AppSettings.togreet.name[Preferences.G_LOC] })
      let inpToGreet = UISwitch.Switcher({ name: 'togreet' })

      //Горячие клавиши

      let lblHotKeyDialogThink = UIText.Label({ caption: GRes.AppSettings.hotKeyDialogThink.name[Preferences.G_LOC] })
      let lblHotKeyDialogThinkPrefix = UIText.Label({ caption: GRes.AppSettings.hotKeyPrefixCtrl.name[Preferences.G_LOC] })
      let inpHotKeyDialogThink = UITextEx.editText({ name: 'hotKeyDialogThink' })
      inpHotKeyDialogThink.disable()

      let lblHotKeyDialogOpen = UIText.Label({ caption: GRes.AppSettings.hotKeyDialogOpen.name[Preferences.G_LOC] })
      let lblHotKeyDialogOpenPrefix = UIText.Label({ caption: GRes.AppSettings.hotKeyPrefixCtrl.name[Preferences.G_LOC] })
      let inpHotKeyDialogOpen = UITextEx.editText({ name: 'hotKeyDialogOpen' })
      inpHotKeyDialogOpen.disable()

      let lblHotKeyDialogLeft = UIText.Label({ caption: GRes.AppSettings.hotKeyDialogLeft.name[Preferences.G_LOC] })
      let lblHotKeyDialogLeftPrefix = UIText.Label({ caption: GRes.AppSettings.hotKeyPrefixCtrl.name[Preferences.G_LOC] })
      let inpHotKeyDialogLeft = UITextEx.editText({ name: 'hotKeyDialogLeft' })
      inpHotKeyDialogLeft.disable()

      let lblHotKeyVisitorBlocked = UIText.Label({ caption: GRes.AppSettings.hotKeyVisitorBlocked.name[Preferences.G_LOC] })
      let lblHotKeyVisitorBlockedPrefix = UIText.Label({
        caption: GRes.AppSettings.hotKeyPrefixCtrl.name[Preferences.G_LOC],
      })
      let inpHotKeyVisitorBlocked = UITextEx.editText({ name: 'hotKeyVisitorBlocked' })
      inpHotKeyVisitorBlocked.disable()

      let lblHotKeyDialogTransfer = UIText.Label({ caption: GRes.AppSettings.hotKeyDialogTransfer.name[Preferences.G_LOC] })
      let lblHotKeyDialogTransferPrefix = UIText.Label({
        caption: GRes.AppSettings.hotKeyPrefixCtrl.name[Preferences.G_LOC],
      })
      let inpHotKeyDialogTransfer = UITextEx.editText({ name: 'hotKeyDialogTransfer' })
      inpHotKeyDialogTransfer.disable()

      let lblHotKeyDialogResend = UIText.Label({ caption: GRes.AppSettings.hotKeyDialogResend.name[Preferences.G_LOC] })
      let lblHotKeyDialogResendPrefix = UIText.Label({ caption: GRes.AppSettings.hotKeyPrefixCtrl.name[Preferences.G_LOC] })
      let inpHotKeyDialogResend = UITextEx.editText({ name: 'hotKeyDialogResend' })
      inpHotKeyDialogResend.disable()

      let lblHotKeyDialogPrev = UIText.Label({ caption: GRes.AppSettings.hotKeyDialogPrev.name[Preferences.G_LOC] })
      let lblHotKeyDialogPrevPrefix = UIText.Label({ caption: GRes.AppSettings.hotKeyPrefixCtrl.name[Preferences.G_LOC] })
      let inpHotKeyDialogPrev = UITextEx.editText({ name: 'hotKeyDialogPrev' })
      inpHotKeyDialogPrev.disable()

      let lblHotKeyDialogNext = UIText.Label({ caption: GRes.AppSettings.hotKeyDialogNext.name[Preferences.G_LOC] })
      let lblHotKeyDialogNextPrefix = UIText.Label({ caption: GRes.AppSettings.hotKeyPrefixCtrl.name[Preferences.G_LOC] })
      let inpHotKeyDialogNext = UITextEx.editText({ name: 'hotKeyDialogNext' })
      inpHotKeyDialogNext.disable()

      let fsetGeneral = UIForm.fieldset({ caption: GRes.AppSettings.fieldset.general.caption[Preferences.G_LOC] })
      let fsetSound = UIForm.fieldset({ caption: GRes.AppSettings.fieldset.sound.caption[Preferences.G_LOC] })
      let fsetNotice = UIForm.fieldset({ caption: GRes.AppSettings.fieldset.notification.caption[Preferences.G_LOC] })
      let fsetHotKey = UIForm.fieldset({ caption: GRes.AppSettings.fieldset.hotkeys.caption[Preferences.G_LOC] })

      formBody.appendChild(fsetGeneral)
      formBody.appendChild(fsetSound)
      formBody.appendChild(fsetNotice)
      formBody.appendChild(fsetHotKey)

      fsetGeneral.appendChild(wrapNode([lblLanguage, inpLanguage], 'grv-watch-setting-field'))
      fsetGeneral.appendChild(wrapNode([lblTimeZone, inpTimeZone], 'grv-watch-setting-field'))

      fsetGeneral.appendChild(wrapNode([inpCurrentInterrupt, lblCurrentInterrupt], 'grv-watch-setting-field'))
      fsetGeneral.appendChild(wrapNode([inpDialogClear, lblDialogClear], 'grv-watch-setting-field'))
      fsetGeneral.appendChild(wrapNode([inpVisitorClear, lblVisitorClear], 'grv-watch-setting-field'))

      fsetGeneral.appendChild(wrapNode([inpToGreet, lblToGreet], 'grv-watch-setting-field'))

      fsetSound.appendChild(wrapNode([inpNoticeSound, lblNoticeSound], 'grv-watch-setting-field'))

      fsetSound.appendChild(wrapNode([inpMessageSound, lblMessageSound], 'grv-watch-setting-field'))
      fsetNotice.appendChild(wrapNode([inpNotice, lblNotice], 'grv-watch-setting-field'))
      //fsetNotice.appendChild(wrapNode([inpAppNotice,lblAppNotice],"grv-watch-setting-field")) //Only PC App
      fsetNotice.appendChild(wrapNode([inpNoticeAccept, lblNoticeAccept], 'grv-watch-setting-field'))

      fsetHotKey.appendChild(
        wrapNode(
          [lblHotKeyDialogThink, lblHotKeyDialogThinkPrefix, inpHotKeyDialogThink],
          'grv-watch-setting-field',
          '__short',
        ),
      )
      fsetHotKey.appendChild(
        wrapNode(
          [lblHotKeyDialogOpen, lblHotKeyDialogOpenPrefix, inpHotKeyDialogOpen],
          'grv-watch-setting-field',
          '__short',
        ),
      )
      fsetHotKey.appendChild(
        wrapNode(
          [lblHotKeyDialogLeft, lblHotKeyDialogLeftPrefix, inpHotKeyDialogLeft],
          'grv-watch-setting-field',
          '__short',
        ),
      )
      fsetHotKey.appendChild(
        wrapNode(
          [lblHotKeyVisitorBlocked, lblHotKeyVisitorBlockedPrefix, inpHotKeyVisitorBlocked],
          'grv-watch-setting-field',
          '__short',
        ),
      )
      fsetHotKey.appendChild(
        wrapNode(
          [lblHotKeyDialogTransfer, lblHotKeyDialogTransferPrefix, inpHotKeyDialogTransfer],
          'grv-watch-setting-field',
          '__short',
        ),
      )
      fsetHotKey.appendChild(
        wrapNode(
          [lblHotKeyDialogResend, lblHotKeyDialogResendPrefix, inpHotKeyDialogResend],
          'grv-watch-setting-field',
          '__short',
        ),
      )
      fsetHotKey.appendChild(
        wrapNode(
          [lblHotKeyDialogPrev, lblHotKeyDialogPrevPrefix, inpHotKeyDialogPrev],
          'grv-watch-setting-field',
          '__short',
        ),
      )
      fsetHotKey.appendChild(
        wrapNode(
          [lblHotKeyDialogNext, lblHotKeyDialogNextPrefix, inpHotKeyDialogNext],
          'grv-watch-setting-field',
          '__short',
        ),
      )

      //let btnOk=UIButton.Submit({caption:GRes.Button.Save[Preferences.G_LOC]})

      UI_Elementbundle.addEventListener('change', function (e) {
        bundle.emit('update', UIForm.toObject(this))
        e.preventDefault()
        return false
      })

      UI_Elementbundle.addEventListener('submit', function (e) {
        //btnOk.loading(true)
        bundle.emit('update', UIForm.toObject(this))
        e.preventDefault()
        return false
      })

      //formFooter.appendChild(btnOk)

      UI_Elementbundle.setData = function (data) {
        if (!data) return
        inpLanguage.setValue(data.language)
        inpTimeZone.setValue(data.timezone)
        inpCurrentInterrupt.setChecked(data.currentinterrupt)
        inpVisitorClear.setChecked(data.visitorclear)
        inpDialogClear.setChecked(data.dialogclear)
        inpNoticeSound.setChecked(data.noticesound)
        inpMessageSound.setChecked(data.messagesound)
        inpNotice.setChecked(data.notice); // Only Web App

        /*inpAppNotice.setChecked(data.appnotice)
				if (data.appnotice) inpNotice.setChecked(false) 
				else inpNotice.setChecked(data.notice)*/ //Only PC App

        inpNoticeAccept.setChecked(data.noticeaccept)
        inpToGreet.setChecked(data.togreet)
        inpHotKeyDialogThink.setText(data.hotKeyDialogThink)
        inpHotKeyDialogOpen.setText(data.hotKeyDialogOpen)
        inpHotKeyDialogLeft.setText(data.hotKeyDialogLeft)
        inpHotKeyVisitorBlocked.setText(data.hotKeyVisitorBlocked)
        inpHotKeyDialogTransfer.setText(data.hotKeyDialogTransfer)
        inpHotKeyDialogResend.setText(data.hotKeyDialogResend)
        inpHotKeyDialogPrev.setText(data.hotKeyDialogPrev)
        inpHotKeyDialogNext.setText(data.hotKeyDialogNext)
      }
      UI_Elementbundle.afterUpdate = function (e) {
        setTimeout(function () {
          //UIToast.showShortBottom(GRes.Form.update[Preferences.G_LOC])
          //btnOk.loading(false)
        }, 100)
      }
      if (data) UI_Elementbundle.setData(data)
      return UI_Elementbundle
    }
  }
}
