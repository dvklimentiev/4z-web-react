import UIText from "../Text"
import Preferences from 'Lib/preferences'
import GRes from 'GRes'

export default class UITextEx {
    static editName(a) {
      var inName = UIText.editName(a)
      inName.valid = false
      inName.addEventListener('change', _handleValidate)
  
      function _handleValidate(e) {
        if (inName.value !== '') {
          inName.valid = true
          resetError(this.parentNode)
        } else {
          inName.valid = false
          showError(this.parentNode, GRes.Fields.name.empty[Preferences.G_LOC])
        }
      }
      return inName
    }
    static  editOrganizationName(a) {
      var inName = UIText.editOrganizationName(a)
      inName.valid = false
      inName.addEventListener('change', _handleValidate)
      inName.addEventListener('keyup', _handleValidate)
  
      function _handleValidate(e) {
        if (inName.value !== '') {
          inName.valid = true
          resetError(this.parentNode)
        } else {
          inName.valid = false
          showError(this.parentNode, GRes.Fields.name.empty[Preferences.G_LOC])
        }
      }
      return inName
    }
    static editText(a) {
      var node = UIText.editText(a)
      node.valid = false
      node.validate = function () {
        if (node.value !== '') {
          node.valid = true
          resetError(node.parentNode)
        } else {
          showError(node.parentNode, GRes.Fields.any.empty[Preferences.G_LOC])
        }
        return node.valid
      }
      node.addEventListener('change', node.validate)
      return node
    }
    static editTextArea(a) {
      var node = UIText.editTextArea(a)
      node.validate = function () {
        if (node.value !== '') {
          node.valid = true
          resetError(node.parentNode)
        } else {
          showError(node.parentNode, GRes.Fields.any.empty[Preferences.G_LOC])
        }
        return node.valid
      }
      node.addEventListener('change', node.validate)
      return node
    }
    static editPassword(a) {
      var inPasswd = UIText.editPassword(a)
      inPasswd.valid = false
  
      inPasswd.addEventListener('change', _handleValidate)
      inPasswd.addEventListener('keyup', _handleValidate)
  
      function _handleValidate(e) {
        let el = e.target
        if (el.value !== '') {
          var rating = checkPassword(el.value)
          if (rating < GRes.Fields.password.rating.MEDIUM) {
            showError(el.parentNode, GRes.Fields.password.simple[Preferences.G_LOC])
            inPasswd.valid = false
          } else {
            inPasswd.valid = true
            resetError(el.parentNode)
          }
        } else {
          showError(el.parentNode, GRes.Fields.password.empty[Preferences.G_LOC])
        }
      }
      return inPasswd
    }
    static editMail(a) {
      var inMail = UIText.editMail(a)
      inMail.valid = false
      inMail.addEventListener('change', _handleVerifyEmail.bind(inMail))
      inMail.error = function (err) {
        if (!err || typeof err.type !== 'string') {
          resetError(inMail.parentNode)
          return
        }
        switch (err.type) {
          case 'exist':
            showError(inMail.parentNode, GRes.Fields.mail.exist[Preferences.G_LOC])
            break
          default:
            showError(inMail.parentNode, GRes.Fields.mail.error[Preferences.G_LOC])
            break
        }
      }

      function _handleVerifyEmail(e) {
        let inMail = this
        if (!isMail(inMail.value) && inMail.value) {
          showError(inMail.parentNode, GRes.Fields.mail.error[Preferences.G_LOC])
          inMail.valid = false
        } else {
          inMail.valid = true
          resetError(inMail.parentNode)
        }
        return inMail.valid
      }
      inMail.verify = _handleVerifyEmail.bind(inMail)
      return inMail
    }
    static editPhone(a) {
      var inPhone = UIText.editPhone(a)
      inPhone.valid = false
      inPhone.addEventListener('change', _handleVerifyPhone)
      inPhone.addEventListener('keyup', _handleVerifyPhone)
  
      inPhone.error = function (err) {
        if (!err || typeof err.type !== 'string') {
          resetError(inPhone.parentNode)
          return
        }
        switch (err.type) {
          case 'exist':
            showError(inPhone.parentNode, GRes.Fields.phone.exist[Preferences.G_LOC])
            break
          default:
            showError(inPhone.parentNode, GRes.Fields.phone.error[Preferences.G_LOC])
            break
        }
      }
  
      function _handleVerifyPhone(e) {
        if (!isPhone(inPhone.value) && inPhone.value) {
          showError(inPhone.parentNode, GRes.Fields.phone.error[Preferences.G_LOC])
          inPhone.valid = false
        } else {
          inPhone.value = refinePhone(inPhone.value)
          inPhone.valid = true
          resetError(inPhone.parentNode)
        }
      }
      return inPhone
    }
    static editURL(a) {
      var inURL = UIText.editPhone(a)
      inURL.valid = false
      inURL.addEventListener('change', _handleVerifyURL)
      inURL.addEventListener('keyup', _handleVerifyURL)
  
      inURL.error = function (err) {
        if (!err || typeof err.type !== 'string') {
          resetError(inURL.parentNode)
          return
        }
        switch (err.type) {
          case 'exist':
            showError(inURL.parentNode, GRes.Fields.url.exist[Preferences.G_LOC])
            break
          default:
            showError(inURL.parentNode, GRes.Fields.url.error[Preferences.G_LOC])
            break
        }
      }
  
      function _handleVerifyURL(e) {
        if (!isURL(inURL.value) && inURL.value) {
          showError(inURL.parentNode, GRes.Fields.url.error[Preferences.G_LOC])
          inURL.valid = false
        } else {
          inURL.valid = true
          resetError(inURL.parentNode)
        }
      }
      return inURL
    }
}
